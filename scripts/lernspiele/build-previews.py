#!/usr/bin/env python3
"""Build the LF1 cover illustrations from original, procedural Blender geometry.

Run with system Python (Pillow and Blender are required):
    python scripts/lernspiele/build-previews.py
    python scripts/lernspiele/build-previews.py --scenes kran winkel

The renders are illustrative covers, not screenshots of the interactive games.
No downloaded models, textures, fonts or image-generation inputs are used.
"""

from __future__ import annotations

import argparse
import hashlib
import json
import math
import os
from pathlib import Path
import random
import subprocess
import sys
import tempfile

NAMES = ("baustelle", "sicherheit", "plan", "winkel", "kran")
ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "public/lernspiele/v1"

try:
    import bpy
    from mathutils import Vector
except ImportError:
    bpy = None


def arguments():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--scenes", nargs="+", choices=NAMES, default=list(NAMES))
    parser.add_argument("--render-dir", type=Path)
    return parser.parse_args(sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else None)


def material(name, color, roughness=0.72, metallic=0):
    # The palette is authored in display sRGB; Blender shader inputs are linear.
    linear = tuple(c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4 for c in color)
    mat = bpy.data.materials.new(name)
    mat.diffuse_color = (*linear, 1)
    mat.use_nodes = True
    nodes=mat.node_tree.nodes
    node=nodes.get("Principled BSDF")
    if metallic or roughness < .3:
        node.inputs["Base Color"].default_value = (*linear, 1)
        node.inputs["Roughness"].default_value = roughness
        node.inputs["Metallic"].default_value = metallic
    else:
        nodes.remove(node)
        node=nodes.new("ShaderNodeBsdfToon")
        node.inputs["Color"].default_value = (*linear, 1)
        node.inputs["Size"].default_value=.86
        node.inputs["Smooth"].default_value=.12
        mat.node_tree.links.new(node.outputs[0],nodes.get("Material Output").inputs["Surface"])
    return mat


def cube(name, loc, size, mat, bevel=0.025, rot=None):
    bpy.ops.mesh.primitive_cube_add(size=1, location=loc)
    obj = bpy.context.object
    obj.name = name
    obj.dimensions = size
    if rot:
        obj.rotation_euler = rot
    bpy.ops.object.transform_apply(location=False, rotation=False, scale=True)
    obj.data.materials.append(mat)
    if bevel:
        mod = obj.modifiers.new("Small crafted edges", "BEVEL")
        mod.width, mod.segments = bevel, 2
        normal = obj.modifiers.new("Face normals", "WEIGHTED_NORMAL")
        normal.keep_sharp = True
    return obj


def mesh(name, verts, faces, mat):
    data = bpy.data.meshes.new(name)
    data.from_pydata(verts, [], faces)
    data.update()
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def cylinder(name, loc, radius, depth, mat, vertices=20, rot=None):
    bpy.ops.mesh.primitive_cylinder_add(vertices=vertices, radius=radius, depth=depth, location=loc)
    obj = bpy.context.object
    obj.name = name
    if rot:
        obj.rotation_euler = rot
    obj.data.materials.append(mat)
    bevel = obj.modifiers.new("Rim softness", "BEVEL")
    bevel.width, bevel.segments = min(0.015, radius / 6), 2
    obj.modifiers.new("Face normals", "WEIGHTED_NORMAL")
    return obj


def beam(name, start, end, width, mat, rectangular=None):
    delta = Vector(end) - Vector(start)
    obj = cube(name, (Vector(start) + Vector(end)) / 2,
               (width, rectangular or width, delta.length), mat, min(width * .14, .018))
    obj.rotation_euler = delta.to_track_quat("Z", "Y").to_euler()
    return obj


def rod(name, start, end, radius, mat, vertices=12):
    delta = Vector(end) - Vector(start)
    obj = cylinder(name, (Vector(start) + Vector(end)) / 2, radius, delta.length, mat, vertices)
    obj.rotation_euler = delta.to_track_quat("Z", "Y").to_euler()
    return obj


def path(name, points, radius, mat, cyclic=False):
    data = bpy.data.curves.new(name, "CURVE")
    data.dimensions = "3D"
    data.resolution_u = 2
    data.bevel_depth, data.bevel_resolution = radius, 2
    spline = data.splines.new("POLY")
    spline.points.add(len(points) - 1)
    for p, co in zip(spline.points, points):
        p.co = (*co, 1)
    spline.use_cyclic_u = cyclic
    obj = bpy.data.objects.new(name, data)
    bpy.context.collection.objects.link(obj)
    obj.data.materials.append(mat)
    return obj


def scene_setup(name, camera=(9, -12, 10), target=(0, 0, 1), scale=10):
    bpy.ops.object.select_all(action="SELECT")
    bpy.ops.object.delete(use_global=False)
    for data in bpy.data.materials:
        bpy.data.materials.remove(data)
    global M
    M = {
        "cream": material("Warm lime plaster", (.86, .80, .66)),
        "paper": material("Ivory paper", (.96, .92, .82)),
        "background": material("Warm cream backdrop", (.97, .94, .86)),
        "sand": material("Compacted sandy ground", (.54, .43, .28)),
        "earth": material("Earth edge", (.33, .28, .23)),
        "concrete": material("Concrete", (.52, .56, .54)),
        "teal": material("Petrol teal", (.026, .27, .30)),
        "tealLight": material("Teal highlight", (.08, .43, .44)),
        "navy": material("Deep blue steel", (.025, .060, .10)),
        "steel": material("Galvanised steel", (.35, .44, .47), .48, .45),
        "orange": material("Safety terracotta", (.91, .25, .045)),
        "clay": material("Terracotta tile", (.66, .18, .075)),
        "clayLight": material("Sunlit clay", (.84, .29, .12)),
        "clayDark": material("Tile shadow", (.46, .105, .05)),
        "wood": material("Pine endgrain", (.54, .33, .14)),
        "woodLight": material("Light pine", (.73, .50, .25)),
        "white": material("Warm workwear white", (.92, .91, .84)),
        "yellow": material("Safety amber", (.98, .57, .035)),
        "rubber": material("Soft graphite", (.035, .048, .055)),
        "glass": material("Blue glass", (.10, .31, .38), .22, .2),
        "green": material("Muted sage foliage", (.22, .35, .19)),
        "blueprint": material("Cyan blueprint paper", (.025, .20, .31)),
        "line": material("Blueprint line", (.49, .82, .80)),
    }
    sc = bpy.context.scene
    sc.render.engine = "CYCLES"
    sc.cycles.device = "CPU"
    sc.cycles.samples = 96
    # Debian's Blender build has no OpenImageDenoise; a clean, deterministic
    # CPU render must not depend on that optional library.
    sc.cycles.use_denoising = False
    sc.render.resolution_x, sc.render.resolution_y = 960, 640
    sc.render.resolution_percentage = 100
    sc.render.image_settings.file_format = "PNG"
    sc.render.film_transparent = False
    sc.world.color = (.65, .65, .65)
    sc.world.use_nodes = True
    sc.world.node_tree.nodes["Background"].inputs[0].default_value = (.90, .88, .80, 1)
    sc.world.node_tree.nodes["Background"].inputs[1].default_value = .24
    sc.view_settings.view_transform = "Standard"
    sc.view_settings.look = "None"
    sc.view_settings.exposure = .8
    sc.render.image_settings.color_mode = "RGB"
    sc.render.film_transparent = False
    # Thin ink contours preserve the hand-drawn anime-game character while
    # all shading, perspective, cast shadows and details remain true 3D.
    sc.render.use_freestyle = True
    sc.render.line_thickness = .7
    line_set=bpy.context.view_layer.freestyle_settings.linesets[0]
    line_set.select_crease = False
    line_set.select_silhouette = True
    line_set.select_border = True
    line_set.linestyle.color = (.025, .055, .075)
    line_set.linestyle.alpha = .70
    line_set.linestyle.thickness = .75
    # A broad key and weak cool fill give graphic, readable shadow shapes.
    for loc, energy, size, color in [((-4,-5,10), 1100, 3.5, (1,.89,.72)),
                                     ((6,3,7), 350, 5, (.61,.83,1))]:
        bpy.ops.object.light_add(type="AREA", location=loc)
        light = bpy.context.object
        light.data.energy, light.data.shape, light.data.size = energy, "DISK", size
        light.data.color = color
        light.rotation_euler = (Vector((0,0,1))-light.location).to_track_quat("-Z","Y").to_euler()
    cube("Infinite cream studio", (0,0,-.36), (200,200,.10), M["background"], 0)
    bpy.ops.object.camera_add(location=camera)
    cam = bpy.context.object
    cam.rotation_euler = (Vector(target)-cam.location).to_track_quat("-Z","Y").to_euler()
    cam.data.type, cam.data.ortho_scale = "ORTHO", scale
    cam.data.lens = 45
    sc.camera = cam
    random.seed(14)


def slab(width=8, depth=6, sand=True):
    cube("Solid diorama foundation", (0,0,-.17), (width,depth,.28), M["earth"], .12)
    cube("Construction surface", (0,0,-.015), (width-.05,depth-.05,.10), M["sand" if sand else "paper"], .10)


def pallet(x,y,z=0, scale=1, tiles=True):
    for dx in [-.47, 0, .47]:
        cube("Pallet support", (x+dx*scale,y,z+.13*scale), (.16*scale,1.03*scale,.23*scale), M["wood"], .012)
    for j in range(6):
        cube("Individual pallet board", (x,y+(-.46+j*.185)*scale,z+.27*scale), (1.23*scale,.14*scale,.08*scale), M["woodLight"], .01)
    if tiles:
        for layer in range(7):
            for row in range(4):
                for col in range(2):
                    cube("Stacked interlocking clay tile", (x+(col-.5)*.56*scale,y+(row-1.5)*.235*scale,z+(.36+layer*.095)*scale),
                         (.53*scale,.22*scale,.077*scale), M["clayLight" if (row+layer)%3==0 else "clay"], .018*scale)
        for dx in [-.37,.37]:
            # Two dark straps around the load are modelled geometry.
            path("Pallet strapping", [(x+dx*scale,y-.5*scale,z+.29*scale), (x+dx*scale,y-.5*scale,z+1.02*scale),
                  (x+dx*scale,y+.5*scale,z+1.02*scale),(x+dx*scale,y+.5*scale,z+.29*scale)], .013*scale, M["navy"])


def tile_roof(x,y,width,depth,wall_z,rise):
    run = width/2+.16
    length = depth+.35
    # Closed dark roof substrate makes the many tile overlaps read clearly.
    for side in [-1,1]:
        verts=[(x,y-length/2,wall_z+rise), (x,y+length/2,wall_z+rise),
               (x+side*run,y+length/2,wall_z-.07),(x+side*run,y-length/2,wall_z-.07)]
        mesh("Roof underlay", verts, [(0,1,2,3)], M["clayDark"])
        cols=max(5,round(length/.30)); rows=max(4,round(run/.29))
        for row in range(rows):
            for col in range(cols):
                u0=row/rows; u1=min(1,(row+1.14)/rows)
                yy=y-length/2+(col+.5)*length/cols
                tw=length/cols*.98
                vv=[]
                for u in [u0,u1]:
                    for f,bump in [(-.5,0),(-.27,.022),(0,.043),(.27,.022),(.5,0)]:
                        vv.append((x+side*run*u,yy+f*tw,wall_z+rise-(rise+.07)*u+.035+bump))
                faces=[(i,i+1,i+6,i+5) for i in range(4)]
                obj=mesh("Hand laid curved roof tile",vv,faces,M["clayLight" if (row+col)%4==0 else "clay"])
                solid=obj.modifiers.new("Tile thickness", "SOLIDIFY"); solid.thickness=.032
                bevel=obj.modifiers.new("Fired tile rim", "BEVEL"); bevel.width=.008; bevel.segments=1
        beam("Timber verge", (x,y-length/2-.035,wall_z+rise-.02),(x+side*(run+.03),y-length/2-.035,wall_z-.13),.09,M["woodLight"])
    for j in range(max(5,round(length/.28))):
        cylinder("Clay ridge cap",(x,y-length/2+(j+.5)*length/max(5,round(length/.28)),wall_z+rise+.06),.105,length/max(5,round(length/.28))*.96,M["clayLight"],12,(math.pi/2,0,0))


def house(x,y,width=2.7,depth=2.5,height=1.95,rise=.95):
    cube("Lime plaster walls",(x,y,height/2), (width,depth,height), M["cream"],.035)
    for yy in [y-depth/2,y+depth/2]:
        mesh("Plastered gable",[(x-width/2,yy,height-.02),(x+width/2,yy,height-.02),(x,yy,height+rise)],[(0,1,2)],M["cream"])
    cube("House plinth",(x,y,.14),(width+.06,depth+.05,.24),M["concrete"],.025)
    # Front elevation: door, separate frame, window reveals and muntins.
    fy=y-depth/2-.025
    cube("Door frame",(x+.62,fy,.70),(.66,.12,1.40),M["wood"],.018)
    cube("Teal entrance door",(x+.62,fy-.075,.70),(.52,.06,1.27),M["teal"],.012)
    cube("Door glass",(x+.62,fy-.112,1.02),(.34,.018,.43),M["glass"],.006)
    cylinder("Door handle",(x+.80,fy-.15,.68),.022,.10,M["steel"],12,(math.pi/2,0,0))
    for wx in [x-.65]:
        cube("Deep window surround",(wx,fy,.99),(.83,.14,.90),M["wood"],.015)
        cube("Blue window pane",(wx,fy-.08,.99),(.68,.025,.74),M["glass"],.004)
        cube("Window cross vertical",(wx,fy-.105,.99),(.034,.035,.77),M["paper"],.003)
        cube("Window cross horizontal",(wx,fy-.105,.99),(.70,.035,.035),M["paper"],.003)
        cube("Stone windowsill",(wx,fy-.09,.53),(.94,.26,.07),M["paper"],.01)
    # Side window visible to the camera.
    sx=x+width/2+.028
    cube("Side window frame",(sx,y+.25,1.05),(.10,.87,.86),M["wood"],.012)
    cube("Side window glass",(sx+.06,y+.25,1.05),(.028,.73,.72),M["glass"],.003)
    cube("Side window mullion",(sx+.085,y+.25,1.05),(.025,.035,.74),M["paper"],.003)
    tile_roof(x,y,width,depth,height,rise)
    cube("Chimney",(x+.55,y+.60,height+rise-.02),(.34,.38,.97),M["concrete"],.025)
    cube("Chimney cap",(x+.55,y+.60,height+rise+.48),(.44,.48,.10),M["navy"],.02)
    for side in [-1,1]:
        rod("Rain gutter",(x+side*(width/2+.18),y-depth/2-.18,height-.10),(x+side*(width/2+.18),y+depth/2+.18,height-.10),.05,M["steel"])
    path("Downpipe",[(sx+.15,y+depth/2-.08,height-.10),(sx+.20,y+depth/2-.08,height-.32),(sx+.20,y+depth/2-.08,.14)],.036,M["steel"])


def fence(start,end,height=1.15):
    a,b=Vector(start),Vector(end); direction=b-a; dist=direction.length
    for i in range(2):
        p=a+direction*i
        cube("Fence concrete foot",(p.x,p.y,.08),(.50,.25,.16),M["concrete"],.03)
        rod("Fence upright",(p.x,p.y,.11),(p.x,p.y,height+.12),.034,M["steel"])
    for z in [.28,height]:
        rod("Fence horizontal rail",(a.x,a.y,z),(b.x,b.y,z),.027,M["steel"])
    for i in range(1,int(dist/.16)):
        p=a+direction*(i/(int(dist/.16)))
        rod("Welded mesh wire",(p.x,p.y,.28),(p.x,p.y,height),.009,M["steel"],6)
    for z in [.48,.70,.91]:
        rod("Fine fence mesh",(a.x,a.y,z),(b.x,b.y,z),.009,M["steel"],6)


def van(x,y):
    # Long axis is Y; cabin and load compartment have distinct profiles.
    cube("Van chassis",(x,y,.39),(1.29,2.55,.24),M["navy"],.08)
    cube("Van rear cargo body",(x,y+.39,1.0),(1.30,1.65,1.20),M["white"],.11)
    cube("Cabin",(x,y-.67,.96),(1.29,.78,1.08),M["white"],.13)
    cube("Van hood",(x,y-1.09,.72),(1.30,.47,.52),M["white"],.08)
    cube("Windshield dark gasket",(x,y-1.055,1.23),(1.10,.04,.50),M["navy"],.025,(-.16,0,0))
    cube("Windshield",(x,y-1.084,1.23),(1.00,.025,.40),M["glass"],.018,(-.16,0,0))
    for side in [-1,1]:
        cube("Side cabin glass",(x+side*.659,y-.67,1.23),(.025,.56,.43),M["glass"],.025)
        cube("Sliding cargo door detail",(x+side*.66,y+.39,1.03),(.014,1.24,.88),M["paper"],.035)
        cube("Door handle",(x+side*.68,y-.28,.94),(.035,.14,.035),M["navy"],.01)
        cube("Cargo handle",(x+side*.68,y+.60,.96),(.035,.16,.035),M["navy"],.01)
        cube("Wing mirror",(x+side*.80,y-.89,1.11),(.16,.18,.14),M["navy"],.035)
        for yy in [y-.87,y+.88]:
            cylinder("Van tyre",(x+side*.65,yy,.40),.28,.16,M["rubber"],24,(0,math.pi/2,0))
            cylinder("Van wheel alloy",(x+side*.746,yy,.40),.155,.018,M["steel"],16,(0,math.pi/2,0))
            cylinder("Wheel hub",(x+side*.763,yy,.40),.064,.025,M["navy"],12,(0,math.pi/2,0))
        cube("Van headlamp",(x+side*.43,y-1.34,.72),(.28,.027,.16),M["paper"],.02)
    cube("Van front bumper",(x,y-1.36,.43),(1.28,.11,.15),M["navy"],.035)
    cube("Van grille",(x,y-1.335,.62),(.42,.025,.14),M["navy"],.012)
    for j in range(3):
        cube("Grille slat",(x,y-1.355,.58+j*.035),(.34,.025,.012),M["steel"],.001)


def cone(x,y,scale=.8):
    cube("Traffic cone rubber base",(x,y,.05*scale),(.48*scale,.48*scale,.10*scale),M["navy"],.025)
    for z,r1,r2,mat in [(.16,.18,.14,"orange"),(.31,.14,.10,"white"),(.46,.10,.045,"orange")]:
        bpy.ops.mesh.primitive_cone_add(vertices=24,radius1=r1*scale,radius2=r2*scale,depth=.18*scale,location=(x,y,z*scale))
        bpy.context.object.data.materials.append(M[mat])


def barrier(x,y,width=2.5):
    for dx in [-width*.40,width*.40]:
        cube("Barrier stabiliser",(x+dx,y,.10),(.38,.64,.17),M["navy"],.03)
        cube("Barrier post",(x+dx,y,.65),(.07,.07,1.12),M["steel"],.01)
    cube("Safety barricade board",(x,y,.99),(width,.11,.29),M["white"],.025)
    for i in range(7):
        xx=x-width/2+.19+i*(width-.38)/6
        cube("Terracotta barricade stripe",(xx,y-.061,.99),(.19,.015,.285),M["orange"],.002,(0,-.33,0))
    for dx in [-width*.40,width*.40]:
        cylinder("Amber warning lamp",(x+dx,y,1.26),.075,.10,M["yellow"],16,(math.pi/2,0,0))


def scattered_ground(xmin=-3.5,xmax=3.5,ymin=-2.5,ymax=2.5,count=55):
    for i in range(count):
        x=random.uniform(xmin,xmax); y=random.uniform(ymin,ymax)
        cube("Small ground aggregate",(x,y,.052),(random.uniform(.025,.08),random.uniform(.02,.07),.018),M["woodLight"] if i%3 else M["earth"],.004, (0,0,random.random()*3))


def baustelle():
    scene_setup("baustelle",(10,-13,11),(0,0,1.05),10.2)
    slab(8.3,6.4)
    # The walkway is visibly separate and unobstructed along the front edge.
    cube("Dedicated pedestrian pavement",(0,-2.48,.075),(8.15,1.17,.15),M["concrete"],.015)
    for i in range(13):
        x=-3.75+i*.62
        cube("Paving joint",(x,-2.48,.154),(.013,1.15,.007),M["earth"],0)
    cube("Walkway ochre boundary",(0,-1.88,.145),(8.15,.075,.025),M["yellow"],.008)
    house(1.1,.95,2.9,2.65,1.95,1.03)
    van(-2.55,.25)
    pallet(.10,-.91,scale=.94)
    for a,b in [((-3.8,2.70),(-1.1,2.70)),((-1.1,2.70),(1.5,2.70)),((1.5,2.70),(3.75,2.70))]:
        fence(a,b)
    for xx in [-3.4,3.2]:
        cone(xx,-1.46,.65)
    # Several sawn timbers beside the house reinforce the active work setting.
    for j in range(4):
        cube("Stored timber",(3.16,.22,.14+j*.075),(.24,1.55,.065),M["woodLight"],.012)


def sicherheit():
    scene_setup("sicherheit",(9,-12,10),(.1,.2,.6),8.1)
    slab(6.7,5.3)
    scattered_ground(-3.2,3.2,-2.4,2.4,45)
    cube("Clear pedestrian strip",(0,-2.02,.06),(6.5,.75,.11),M["concrete"],.015)
    cube("Pedestrian edge",(0,-1.59,.13),(6.5,.06,.025),M["yellow"],.004)
    barrier(.05,-.78,3.30)
    cone(-2.05,-.58,.95); cone(2.13,-.58,.95)
    # A tidy coiled extension cable sits in the secured work area.
    for turn in range(5):
        r=.40+turn*.049
        path("Neatly coiled extension lead",[(.88+r*math.cos(i*math.tau/72),.64+r*math.sin(i*math.tau/72),.11+turn*.014) for i in range(73)],.028,M["orange"])
    path("Cable tail",[(1.28,.28,.11),(1.61,.14,.11),(1.79,.40,.11),(1.66,.77,.11)],.028,M["orange"])
    cube("Cable plug",(1.66,.83,.13),(.13,.21,.12),M["navy"],.026)
    for xx in [1.63,1.69]: rod("Plug pin",(xx,.93,.13),(xx,1.02,.13),.012,M["steel"])
    # Low workbench, stored tools, materials: a safe, recognisable work station.
    for dx in [-.70,.70]:
        for dy in [-.30,.30]: cube("Workbench leg",(-1.24+dx,1.22+dy,.50),(.09,.09,.96),M["teal"],.013)
    cube("Workbench timber top",(-1.24,1.22,1.0),(1.72,.87,.13),M["woodLight"],.035)
    for j in range(4):
        cube("Roof tile at work station",(-1.63+j*.23,1.24,1.11),(.20,.57,.08),M["clayLight"],.015)
    cube("Hammer handle",(-.78,1.02,1.12),(.10,.52,.07),M["wood"],.018,(0,0,-.3))
    cube("Hammer head",(-.85,1.23,1.16),(.27,.12,.14),M["steel"],.025)
    cube("Toolbox body",(2.03,1.56,.27),(.88,.54,.44),M["teal"],.06)
    cube("Toolbox lid",(2.03,1.56,.51),(.91,.57,.10),M["navy"],.025)
    path("Toolbox handle",[(1.83,1.56,.56),(1.83,1.56,.70),(2.23,1.56,.70),(2.23,1.56,.56)],.035,M["steel"])
    for xx in [1.77,2.29]: cube("Toolbox clasp",(xx,1.266,.47),(.06,.035,.14),M["steel"],.01)
    fence((-3.03,2.20),(-.55,2.20),1.20)
    fence((-.55,2.20),(2.91,2.20),1.20)
    # Blank triangular caution pictogram, with geometric exclamation only.
    rod("Safety sign post",(-2.53,.70,.08),(-2.53,.70,1.78),.045,M["steel"])
    mesh("Triangle sign dark rim",[(-3.04,.64,1.40),(-2.02,.64,1.40),(-2.53,.64,2.28)],[(0,1,2)],M["navy"])
    mesh("Triangle sign amber",[(-2.95,.625,1.45),(-2.11,.625,1.45),(-2.53,.625,2.17)],[(0,1,2)],M["yellow"])
    cube("Caution symbol bar",(-2.53,.609,1.83),(.065,.016,.27),M["navy"],.009)
    cube("Caution symbol dot",(-2.53,.609,1.59),(.068,.016,.066),M["navy"],.01)


def blueprint_line(points, radius=.010):
    path("Fine drafted plan line",[(x,y,.153) for x,y in points],radius,M["line"])


def plan():
    scene_setup("plan",(9,-12,11),(0,0,.55),8.0)
    slab(6.9,5.4,False)
    # An oversized blueprint and the corresponding separate solid building.
    cube("Blueprint sheet",(-1.36,-.66,.117),(2.85,3.40,.032),M["blueprint"],.025)
    for xx in [-2.60,-.13]: blueprint_line([(xx,-2.17),(xx,.85)],.008)
    for yy in [-2.17,.85]: blueprint_line([(-2.60,yy),(-.13,yy)],.008)
    # Floor plan with wall double-lines, door opening and roof projection.
    for off in [0,.075]:
        blueprint_line([(-2.26+off,-1.58+off),(-.52-off,-1.58+off),(-.52-off,.18-off),(-2.26+off,.18-off),(-2.26+off,-1.58+off)])
    blueprint_line([(-1.30,-1.51),(-1.30,-.40),(-.60,-.40)])
    blueprint_line([(-2.20,-.50),(-1.75,-.50)])
    blueprint_line([(-1.75,-.50),(-1.75,.10)])
    blueprint_line([(-2.40,-1.74),(-.38,-1.74)],.007)
    blueprint_line([(-2.40,-1.85),(-2.40,-1.64)],.007)
    blueprint_line([(-.38,-1.85),(-.38,-1.64)],.007)
    blueprint_line([(-2.40,.37),(-.38,.37)],.007)
    blueprint_line([(-1.39,.26),(-1.39,.50)],.007)
    blueprint_line([(-2.29,-.10),(-1.39,.67),(-.48,-.10)],.011)
    for i in range(5): blueprint_line([(-2.36+i*.45,-1.80),(-2.31+i*.45,-1.69)],.006)
    # A slight curled corner with visible back face.
    mesh("Lifted blueprint corner",[(-2.785,-2.36,.135),(-2.34,-2.36,.135),(-2.785,-1.96,.135),(-2.76,-2.31,.30)],[(0,1,3),(0,3,2)],M["blueprint"])
    house(1.30,.84,2.25,2.10,1.47,.80)
    # Measuring ruler lies alongside the sheet, with real engraved ticks.
    cube("Architect ruler",(.06,-.80,.19),(.37,3.15,.12),M["woodLight"],.018)
    for i in range(31):
        yy=-2.28+i*.098
        cube("Ruler millimetre tick",(-.075+(0 if i%5 else .035),yy,.256),(.09 if i%5 else .16,.012,.007),M["navy"],0)
    # Set square, not a printed graphic: triangular extruded drafting tool.
    verts=[(.53,-1.84,.17),(2.42,-1.84,.17),(2.42,-.66,.17),(.88,-1.68,.17),(2.25,-1.68,.17),(2.25,-.83,.17)]
    sq=mesh("Teal architectural set square",verts,[(0,1,4,3),(1,2,5,4),(2,0,3,5)],M["teal"])
    mod=sq.modifiers.new("Solid set square", "SOLIDIFY"); mod.thickness=.08
    for i in range(10): cube("Set square tick",(.75+i*.15,-1.80,.185),(.012,.08,.008),M["paper"],0)
    rod("Carpenter pencil",(-2.43,1.25,.18),(-.26,1.25,.18),.045,M["orange"],6)
    rod("Pencil graphite",(-2.56,1.25,.18),(-2.43,1.25,.18),.025,M["navy"],6)


def winkel():
    scene_setup("winkel",(9,-12,11),(0,0,.16),7.8)
    slab(6.8,5.4)
    scattered_ground(-3.25,3.25,-2.5,2.5,90)
    # Exact 3:4:5 geometry in world units, uniformly scaled by .93.
    a=(-2.35,-1.44); b=(1.37,-1.44); c=(-2.35,1.35)
    for x,y in [a,b,c]:
        cube("Survey timber stake",(x,y,.27),(.13,.13,.63),M["woodLight"],.015)
        cube("Stake contrasting top",(x,y,.57),(.16,.16,.055),M["orange"],.01)
        for dz in [.32,.36]:
            path("String knot",[(x+.095*math.cos(i*math.tau/20),y+.095*math.sin(i*math.tau/20),dz) for i in range(21)],.012,M["yellow"])
    for p,q in [(a,b),(a,c),(b,c)]: path("Taut 3-4-5 setting-out string",[(p[0],p[1],.36),(q[0],q[1],.36)],.014,M["yellow"])
    # A measured, visible right angle sits inside the corner.
    path("Right angle corner marker",[(a[0]+.50,a[1],.095),(a[0]+.50,a[1]+.50,.095),(a[0],a[1]+.50,.095)],.025,M["teal"])
    # Flat metal measuring tape is extended parallel to the long edge.
    cube("Extended steel tape",(-.39,-1.86,.075),(3.92,.11,.025),M["yellow"],.004)
    for i in range(40):
        cube("Tape measure graduation",(-2.31+i*.093,-1.88,.093),(.012,.052 if i%5 else .09,.008),M["navy"],0)
    cube("Tape measure teal case",(1.72,-1.84,.26),(.60,.43,.45),M["teal"],.11)
    cube("Tape measure orange button",(1.72,-1.84,.503),(.23,.22,.035),M["orange"],.025)
    cylinder("Tape measure metal side",(1.72,-2.065,.26),.15,.025,M["steel"],24,(math.pi/2,0,0))
    path("Tape wrist loop",[(1.97+.17*math.cos(i*math.tau/30),-1.85+.25*math.sin(i*math.tau/30),.08) for i in range(31)],.028,M["navy"])
    # Three and four physical brass markers make the method legible without text.
    for i in range(1,4): cylinder("Four-unit baseline marker",(a[0]+.93*i,-1.40,.08),.045,.035,M["white"],12)
    for i in range(1,3): cylinder("Three-unit upright marker",(-2.31,a[1]+.93*i,.08),.045,.035,M["white"],12)
    # Spare materials keep the cover anchored in the building trade.
    pallet(2.12,1.27,scale=.75,tiles=True)
    for j in range(3):
        cube("Timber for setting out",(.35+j*.26,2.03,.13),(.19,1.00,.12),M["woodLight"],.015,(0,0,-.30))
    cylinder("Survey string reel",(.26,.80,.16),.25,.24,M["orange"],24)
    for z in [.05,.29]: cylinder("Reel rim",(.26,.80,z),.30,.04,M["navy"],24)


def kran():
    scene_setup("kran",(10,-15,11),(0,.1,2.35),11.2)
    slab(7.6,5.7)
    scattered_ground(-3.5,3.5,-2.5,2.5,40)
    # A school-scale tower crane, with spread base, concrete ballast and
    # visible lattice bracing; the small load remains close to the ground.
    cx,cy=-.85,.38
    for dx,dy in [(-.74,-.64),(-.74,.64),(.74,-.64),(.74,.64)]:
        cube("Crane concrete ballast block",(cx+dx,cy+dy,.22),(.72,.65,.34),M["concrete"],.03)
    beam("Cruciform crane base",(cx-1.02,cy,.39),(cx+1.02,cy,.39),.20,M["navy"])
    beam("Cruciform crane base",(cx,cy-.94,.39),(cx,cy+.94,.39),.20,M["navy"])
    side=.47; top=4.36; bottom=.45; levels=7
    for dx in [-side/2,side/2]:
        for dy in [-side/2,side/2]: beam("Tower corner chord",(cx+dx,cy+dy,bottom),(cx+dx,cy+dy,top),.065,M["orange"])
    for i in range(levels+1):
        z=bottom+(top-bottom)*i/levels
        for axis in [0,1]:
            for sign in [-1,1]:
                a=(cx-side/2,cy+sign*side/2,z) if axis==0 else (cx+sign*side/2,cy-side/2,z)
                b=(cx+side/2,cy+sign*side/2,z) if axis==0 else (cx+sign*side/2,cy+side/2,z)
                beam("Tower horizontal brace",a,b,.043,M["orange"])
    for i in range(levels):
        z0=bottom+(top-bottom)*i/levels; z1=bottom+(top-bottom)*(i+1)/levels
        for axis in [0,1]:
            for sign in [-1,1]:
                if axis==0:
                    a=(cx-side/2,cy+sign*side/2,z0); b=(cx+side/2,cy+sign*side/2,z1)
                else:
                    a=(cx+sign*side/2,cy-side/2,z0); b=(cx+sign*side/2,cy+side/2,z1)
                beam("Tower diagonal lattice",a,b,.036,M["yellow"])
    cylinder("Crane slewing ring",(cx,cy,4.39),.39,.16,M["navy"],32)
    cube("Machinery deck",(cx-.23,cy,4.55),(1.04,.81,.15),M["orange"],.035)
    # Cab has real window panels and roof overhang.
    cube("Crane operator cab",(cx+.02,cy-.52,4.50),(.62,.55,.58),M["teal"],.05)
    cube("Cab front glass",(cx+.02,cy-.807,4.54),(.50,.018,.35),M["glass"],.018)
    cube("Cab side glass",(cx+.343,cy-.52,4.54),(.018,.39,.35),M["glass"],.012)
    cube("Cab roof",(cx+.02,cy-.52,4.82),(.71,.65,.07),M["navy"],.025)
    # Long horizontal triangular lattice jib extends towards the load.
    x0=cx-1.90; x1=cx+3.36; zz=4.72; ww=.39; hh=.40
    for yy in [cy-ww/2,cy+ww/2]: beam("Jib bottom chord",(x0,yy,zz),(x1,yy,zz),.054,M["orange"])
    beam("Jib top chord",(x0,cy,zz+hh),(x1,cy,zz+hh),.058,M["orange"])
    segments=17
    for i in range(segments+1):
        xx=x0+(x1-x0)*i/segments
        beam("Jib cross member",(xx,cy-ww/2,zz),(xx,cy+ww/2,zz),.035,M["orange"])
        for sign in [-1,1]: beam("Jib triangle",(xx,cy+sign*ww/2,zz),(xx,cy,zz+hh),.031,M["orange"])
        if i<segments:
            xn=x0+(x1-x0)*(i+1)/segments
            for sign in [-1,1]: beam("Jib diagonal lattice",(xx,cy+sign*ww/2,zz),(xn,cy,zz+hh),.030,M["yellow"])
    # Counter-jib ballast is separate from the main jib and clearly attached.
    for i in range(4): cube("Counter-jib concrete ballast",(cx-1.35+i*.20,cy,4.52),(.17,.66,.46),M["concrete"],.018)
    # Tower head and tie cables support both the working and counter jib.
    beam("Tower head",(cx,cy,4.75),(cx,cy,5.55),.085,M["orange"])
    for xx in [cx-1.77,cx+2.18]:
        for yy in [cy-.17,cy+.17]: rod("Jib suspension cable",(cx,cy,5.55),(xx,yy,5.10),.012,M["navy"])
    # Moving trolley, paired hoist cable and visible hook above a small pallet.
    tx=cx+2.10
    cube("Hoist trolley",(tx,cy,4.65),(.36,.47,.13),M["navy"],.022)
    for dy in [-.16,.16]: rod("Paired load cable",(tx,cy+dy,4.63),(tx,cy+dy,1.31),.010,M["navy"])
    cube("Hook pulley block",(tx,cy,1.25),(.20,.23,.25),M["orange"],.025)
    for dy in [-.13,.13]: cylinder("Hook block sheave",(tx,cy+dy,1.27),.071,.024,M["navy"],20,(math.pi/2,0,0))
    path("Forged load hook",[(tx,cy,1.15),(tx-.04,cy,1.03),(tx+.015,cy,.96),(tx+.11,cy,.97),(tx+.15,cy,1.04)],.034,M["steel"])
    pallet(tx,cy,.0,.69,True)
    # Two slings connect the low, modest load to the hook.
    for dy in [-.31,.31]: rod("Load sling",(tx,cy,1.02),(tx,cy+dy,.70),.016,M["teal"])
    barrier(.40,-1.98,2.6)
    cone(2.25,-1.88,.75)
    cone(-2.74,-1.61,.75)


def render(args):
    args.render_dir.mkdir(parents=True, exist_ok=True)
    for name in args.scenes:
        globals()[name]()
        bpy.context.scene.render.filepath = str(args.render_dir / f"{name}.png")
        bpy.ops.wm.save_as_mainfile(filepath=str(args.render_dir / f"{name}.blend")) if os.environ.get("KEEP_COVER_BLEND") else None
        bpy.ops.render.render(write_still=True)
        print(f"COVER_COMPLETE {name}", flush=True)


def main():
    args=arguments()
    if bpy is not None:
        render(args)
        return
    from PIL import Image
    OUT.mkdir(parents=True, exist_ok=True)
    render_dir=args.render_dir or Path(tempfile.gettempdir()) / "dachdecker-lf1-previews"
    render_dir.mkdir(parents=True, exist_ok=True)
    command=[os.environ.get("BLENDER", "/usr/bin/blender"),"--background","--factory-startup","--threads","4","--python",str(Path(__file__).resolve()),"--","--render-dir",str(render_dir),"--scenes",*args.scenes]
    log_path=render_dir/"render.log"
    with log_path.open("w") as log:
        result=subprocess.run(command,stdout=log,stderr=subprocess.STDOUT)
    if result.returncode:
        print(log_path.read_text()[-6000:],file=sys.stderr)
        raise SystemExit(result.returncode)
    for name in args.scenes:
        im=Image.open(render_dir/f"{name}.png").convert("RGB")
        target=OUT/f"{name}.webp"
        for quality in (88,84,80,76):
            im.save(target,"WEBP",quality=quality,method=6)
            if target.stat().st_size < 250*1024: break
        if target.stat().st_size >= 250*1024:
            raise RuntimeError(f"Cover exceeds 250 KiB: {target}")
    entries=[]
    for name in NAMES:
        p=OUT/f"{name}.webp"
        if p.exists():
            with Image.open(p) as im: width,height=im.size
            entries.append({"id":name,"src":f"/lernspiele/v1/{name}.webp","width":width,"height":height,"bytes":p.stat().st_size,"sha256":hashlib.sha256(p.read_bytes()).hexdigest()})
    (OUT/"covers-manifest.json").write_text(json.dumps({"generator":"scripts/lernspiele/build-previews.py","kind":"Original procedural Blender cover illustrations; not in-game screenshots","covers":entries},indent=2)+"\n")
    print(json.dumps(entries,indent=2))


if __name__ == "__main__":
    main()
