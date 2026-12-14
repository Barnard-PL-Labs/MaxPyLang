const e={code:`import maxpylang as mp
from maxpylang.objects import absolutepath

patch = mp.MaxPatch()
obj = patch.place(absolutepath)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('absolutepath')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,77,22],text:"absolutepath"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},t={code:`import maxpylang as mp
from maxpylang.objects import active

patch = mp.MaxPatch()
obj = patch.place(active)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('active')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["int"],patching_rect:[80,80,40,22],text:"active"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},n={code:`import maxpylang as mp
from maxpylang.objects import adstatus

patch = mp.MaxPatch()
obj = patch.place(adstatus('sr'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('adstatus')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["","int"],patching_rect:[80,80,54,22],text:"adstatus sr"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},o={code:`import maxpylang as mp
from maxpylang.objects import attrui

patch = mp.MaxPatch()
obj = patch.place(attrui)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('attrui')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"attrui",numinlets:1,numoutlets:1,outlettype:[""],parameter_enable:0,patching_rect:[80,80,150,22],text:"attrui"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},a={code:`import maxpylang as mp
from maxpylang.objects import autopattr

patch = mp.MaxPatch()
obj = patch.place(autopattr)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('autopattr')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["","","",""],patching_rect:[80,80,56,22],text:"autopattr",varname:"u651002803"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},i={code:`import maxpylang as mp
from maxpylang.objects import bendout

patch = mp.MaxPatch()
obj = patch.place(bendout)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('bendout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:0,patching_rect:[80,80,52,22],text:"bendout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},s={code:`import maxpylang as mp
from maxpylang.objects import bgcolor

patch = mp.MaxPatch()
obj = patch.place(bgcolor)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('bgcolor')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:0,patching_rect:[80,80,48,22],text:"bgcolor"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},l={code:`import maxpylang as mp
from maxpylang.objects import bline

patch = mp.MaxPatch()
obj = patch.place(bline)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('bline')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,34,22],text:"bline"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},p={code:`import maxpylang as mp
from maxpylang.objects import borax

patch = mp.MaxPatch()
obj = patch.place(borax)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('borax')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:9,outlettype:["int","int","int","int","int","int","int","int","int"],patching_rect:[80,80,39,22],text:"borax"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},c={code:`import maxpylang as mp
from maxpylang.objects import bpatcher

patch = mp.MaxPatch()
obj = patch.place(bpatcher)[0]
# it has no inlets or outlets: it works on its own
patch.save('bpatcher')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{bgmode:0,border:0,clickthrough:0,enablehscroll:0,enablevscroll:0,id:"obj-1",lockeddragscroll:0,lockedsize:0,maxclass:"bpatcher",numinlets:0,numoutlets:0,offset:[0,0],patching_rect:[80,80,128,128],text:"bpatcher",viewvisibility:1}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},r={code:`import maxpylang as mp
from maxpylang.objects import capture

patch = mp.MaxPatch()
obj = patch.place(capture)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('capture')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","int"],patching_rect:[80,80,49,22],text:"capture"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},b={code:`import maxpylang as mp
from maxpylang.objects import cartopol

patch = mp.MaxPatch()
obj = patch.place(cartopol)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cartopol')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["float","float"],patching_rect:[80,80,51,22],text:"cartopol"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},d={code:`import maxpylang as mp
from maxpylang.objects import chooser

patch = mp.MaxPatch()
obj = patch.place(chooser)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('chooser')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{fontface:0,fontname:"Arial",fontsize:12,id:"obj-1",items:"<empty>",maxclass:"chooser",numinlets:1,numoutlets:6,outlettype:["","","","","",""],parameter_enable:0,patching_rect:[80,80,100,100],text:"chooser"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},m={code:`import maxpylang as mp
from maxpylang.objects import clip

patch = mp.MaxPatch()
obj = patch.place(clip)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('clip')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:[""],patching_rect:[80,80,27,22],text:"clip"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},h={code:`import maxpylang as mp
from maxpylang.objects import closebang

patch = mp.MaxPatch()
obj = patch.place(closebang)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('closebang')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["bang"],patching_rect:[80,80,63,22],text:"closebang"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},u={code:`import maxpylang as mp
from maxpylang.objects import colorpicker

patch = mp.MaxPatch()
obj = patch.place(colorpicker)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('colorpicker')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list","bang"],patching_rect:[80,80,67,22],text:"colorpicker"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},_={code:`import maxpylang as mp
from maxpylang.objects import combine

patch = mp.MaxPatch()
obj = patch.place(combine)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('combine')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,54,22],text:"combine"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},g={code:`import maxpylang as mp
from maxpylang.objects import conformpath

patch = mp.MaxPatch()
obj = patch.place(conformpath)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('conformpath')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","int"],patching_rect:[80,80,75,22],text:"conformpath"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},f={code:`import maxpylang as mp
from maxpylang.objects import console

patch = mp.MaxPatch()
obj = patch.place(console)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('console')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","","int"],patching_rect:[80,80,50,22],text:"console"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},v={code:`import maxpylang as mp
from maxpylang.objects import cpuclock

patch = mp.MaxPatch()
obj = patch.place(cpuclock)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cpuclock')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["float"],patching_rect:[80,80,55,22],text:"cpuclock"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},x={code:`import maxpylang as mp
from maxpylang.objects import crosspatch

patch = mp.MaxPatch()
obj = patch.place(crosspatch)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('crosspatch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{dividers:"none",fontface:0,fontname:"Arial",fontsize:12,id:"obj-1",incolormap:"none",maxclass:"crosspatch",numinlets:1,numins:4,numoutlets:2,numouts:4,outcolormap:"none",outlettype:["","dictionary"],parameter_enable:0,patching_rect:[80,80,280,80],text:"crosspatch"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},j={code:`import maxpylang as mp
from maxpylang.objects import ctlout

patch = mp.MaxPatch()
obj = patch.place(ctlout)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('ctlout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:0,patching_rect:[80,80,37,22],text:"ctlout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},y={code:`import maxpylang as mp
from maxpylang.objects import cycle

patch = mp.MaxPatch()
obj = patch.place(cycle)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cycle')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,36,22],text:"cycle"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},w={code:`import maxpylang as mp
from maxpylang.objects import decode

patch = mp.MaxPatch()
obj = patch.place(decode)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('decode')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["int"],patching_rect:[80,80,48,22],text:"decode"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},z={code:`import maxpylang as mp
from maxpylang.objects import defer

patch = mp.MaxPatch()
obj = patch.place(defer)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('defer')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,36,22],text:"defer"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},k={code:`import maxpylang as mp
from maxpylang.objects import deferlow

patch = mp.MaxPatch()
obj = patch.place(deferlow)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('deferlow')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,54,22],text:"deferlow"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},A={code:`import maxpylang as mp
from maxpylang.objects import detonate

patch = mp.MaxPatch()
obj = patch.place(detonate)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('detonate')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:8,numoutlets:8,outlettype:["int","int","int","int","int","int","int","int"],patching_rect:[80,80,55,22],save:["#N","detonate","u043002644",";","#X","setparam",0,"Time",0,0,999999,0,1e3,200,0,";","#X","setparam",1,"Pitch",0,0,127,60,12,4,0,";","#X","setparam",2,"Vel",0,0,127,64,12,4,0,";","#X","setparam",3,"Dur",0,1,99999,200,800,200,0,";","#X","setparam",4,"Chan",0,1,16,1,8,1,0,";","#X","setparam",5,"Track",0,1,32,1,8,1,0,";","#X","setparam",6,"X1",0,0,999,0,80,20,0,";","#X","setparam",7,"X2",0,0,999,0,80,20,0,";","#X","restore",";","#X","stop",";"],text:"detonate"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},M={code:`import maxpylang as mp
from maxpylang.objects import dialog

patch = mp.MaxPatch()
obj = patch.place(dialog)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('dialog')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:3,outlettype:["","bang","bang"],patching_rect:[80,80,41,22],text:"dialog"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},P={code:`import maxpylang as mp
from maxpylang.objects import dropfile

patch = mp.MaxPatch()
obj = patch.place(dropfile)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('dropfile')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"dropfile",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,33,42],text:"dropfile"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},q={code:`import maxpylang as mp
from maxpylang.objects import error

patch = mp.MaxPatch()
obj = patch.place(error)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('error')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,34,22],text:"error"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},X={code:`import maxpylang as mp
from maxpylang.objects import filedate

patch = mp.MaxPatch()
obj = patch.place(filedate)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('filedate')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,47,22],text:"filedate"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},N={code:`import maxpylang as mp
from maxpylang.objects import filein

patch = mp.MaxPatch()
obj = patch.place(filein)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('filein')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:3,outlettype:["int","bang","bang"],patching_rect:[80,80,33,22],text:"filein"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},V={code:`import maxpylang as mp
from maxpylang.objects import filepath

patch = mp.MaxPatch()
obj = patch.place(filepath('search', 1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('filepath')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,47,22],text:"filepath search 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},$={code:`import maxpylang as mp
from maxpylang.objects import filewatch

patch = mp.MaxPatch()
obj = patch.place(filewatch)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('filewatch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["bang"],patching_rect:[80,80,55,22],text:"filewatch"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},T={code:`import maxpylang as mp
from maxpylang.objects import filterdesign

patch = mp.MaxPatch()
obj = patch.place(filterdesign)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('filterdesign')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["dictionary"],patching_rect:[80,80,67,22],text:"filterdesign"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},C={code:`import maxpylang as mp
from maxpylang.objects import filterdetail

patch = mp.MaxPatch()
obj = patch.place(filterdetail)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('filterdetail')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:6,outlettype:["","","","","",""],patching_rect:[80,80,60,22],text:"filterdetail"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},D={code:`import maxpylang as mp
from maxpylang.objects import folder

patch = mp.MaxPatch()
obj = patch.place(folder)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('folder')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","int"],patching_rect:[80,80,39,22],text:"folder"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Q={code:`import maxpylang as mp
from maxpylang.objects import follow

patch = mp.MaxPatch()
obj = patch.place(follow)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('follow')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int","int"],patching_rect:[80,80,39,22],text:"follow"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},S={code:`import maxpylang as mp
from maxpylang.objects import fontlist

patch = mp.MaxPatch()
obj = patch.place(fontlist)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fontlist')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,43,22],text:"fontlist"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},B={code:`import maxpylang as mp
from maxpylang.objects import fpic

patch = mp.MaxPatch()
obj = patch.place(fpic)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fpic')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"fpic",numinlets:1,numoutlets:1,outlettype:["jit_matrix"],patching_rect:[80,80,100,50],text:"fpic"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},E={code:`import maxpylang as mp
from maxpylang.objects import freebang

patch = mp.MaxPatch()
obj = patch.place(freebang)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('freebang')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["bang"],patching_rect:[80,80,56,22],text:"freebang"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},F={code:`import maxpylang as mp
from maxpylang.objects import fswap

patch = mp.MaxPatch()
obj = patch.place(fswap)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fswap')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["int","int"],patching_rect:[80,80,37,22],text:"fswap"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},G={code:`import maxpylang as mp
from maxpylang.objects import gen

patch = mp.MaxPatch()
obj = patch.place(gen)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('gen')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["float"],patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[50,14,28,22],text:"in 1"}},{box:{id:"obj-2",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[305,14,28,22],text:"in 2"}},{box:{id:"obj-3",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[176,149,29.5,22],text:"+"}},{box:{id:"obj-4",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[176,418,35,22],text:"out 1"}}],classnamespace:"dsp.gen",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[{patchline:{destination:["obj-3",0],source:["obj-1",0]}},{patchline:{destination:["obj-3",1],source:["obj-2",0]}},{patchline:{destination:["obj-4",0],source:["obj-3",0]}}],objectsnaponopen:1,openinpresentation:0,rect:[0,0,600,450],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0},patching_rect:[80,80,29,22],text:"gen"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},H={code:`import maxpylang as mp
from maxpylang.objects import gestalt

patch = mp.MaxPatch()
obj = patch.place(gestalt)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('gestalt')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","int"],patching_rect:[80,80,44,22],saved_object_attributes:{selector:""},text:"gestalt"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},I={code:`import maxpylang as mp
from maxpylang.objects import getattr_

patch = mp.MaxPatch()
obj = patch.place(getattr_)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('getattr_')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,43,22],text:"getattr"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},J={code:`import maxpylang as mp
from maxpylang.objects import grab

patch = mp.MaxPatch()
obj = patch.place(grab)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('grab')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,33,22],text:"grab"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},K={code:`import maxpylang as mp
from maxpylang.objects import gswitch2

patch = mp.MaxPatch()
obj = patch.place(gswitch2)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('gswitch2')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"gswitch2",numinlets:2,numoutlets:2,outlettype:["",""],parameter_enable:0,patching_rect:[80,80,39,32],text:"gswitch2"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},L={code:`import maxpylang as mp
from maxpylang.objects import hi

patch = mp.MaxPatch()
obj = patch.place(hi)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('hi')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list",""],patching_rect:[80,80,18,22],text:"hi"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},O={code:`import maxpylang as mp
from maxpylang.objects import hint

patch = mp.MaxPatch()
obj = patch.place(hint)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('hint')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{hint:"Set hint text with the 'set' message",id:"obj-1",maxclass:"hint",numinlets:1,numoutlets:0,patching_rect:[80,80,100,20],text:"hint"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},R={code:`import maxpylang as mp
from maxpylang.objects import hover

patch = mp.MaxPatch()
obj = patch.place(hover)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('hover')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["","","",""],patching_rect:[80,80,39,22],saved_object_attributes:{mode:0},text:"hover"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},U={code:`import maxpylang as mp
from maxpylang.objects import imovie

patch = mp.MaxPatch()
obj = patch.place(imovie)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('imovie')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"imovie",name:"",numinlets:1,numoutlets:3,outlettype:["int","int","int"],patching_rect:[80,80,320,240],text:"imovie"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},W={code:`import maxpylang as mp
from maxpylang.objects import inlet

patch = mp.MaxPatch()
obj = patch.place(inlet)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('inlet')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{comment:"",id:"obj-1",index:0,maxclass:"inlet",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[80,80,30,30],text:"inlet"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Y={code:`import maxpylang as mp
from maxpylang.objects import itable

patch = mp.MaxPatch()
obj = patch.place(itable('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('itable')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"itable",name:"",numinlets:2,numoutlets:2,outlettype:["int","bang"],parameter_enable:0,patching_rect:[80,80,160,145],range:128,size:128,table_data:[0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],text:"itable myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Z={code:`import maxpylang as mp
from maxpylang.objects import js

patch = mp.MaxPatch()
obj = patch.place(js)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('js')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,18,22],saved_object_attributes:{filename:"",parameter_enable:0},text:"js"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ee={code:`import maxpylang as mp
from maxpylang.objects import jstrigger

patch = mp.MaxPatch()
obj = patch.place(jstrigger(1.0))[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('jstrigger')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,51,22],text:"jstrigger 1.0"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},te={code:`import maxpylang as mp
from maxpylang.objects import jsui

patch = mp.MaxPatch()
obj = patch.place(jsui)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jsui')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"jsui",numinlets:1,numoutlets:1,outlettype:[""],parameter_enable:0,patching_rect:[80,80,64,64],text:"jsui"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ne={code:`import maxpylang as mp
from maxpylang.objects import jweb

patch = mp.MaxPatch()
obj = patch.place(jweb)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jweb')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"jweb",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,320,240],rendermode:0,text:"jweb"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},oe={code:`import maxpylang as mp
from maxpylang.objects import lcd

patch = mp.MaxPatch()
obj = patch.place(lcd)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('lcd')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"lcd",numinlets:1,numoutlets:4,outlettype:["list","list","int",""],patching_rect:[80,80,128,128],text:"lcd"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ae={code:`import maxpylang as mp
from maxpylang.objects import linedrive

patch = mp.MaxPatch()
obj = patch.place(linedrive(1.0, 1.0, 1.0, 1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('linedrive')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,53,22],text:"linedrive 1.0 1.0 1.0 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ie={code:`import maxpylang as mp
from maxpylang.objects import mappings

patch = mp.MaxPatch()
obj = patch.place(mappings)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('mappings')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,61,22],text:"mappings"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},se={code:`import maxpylang as mp
from maxpylang.objects import matrix

patch = mp.MaxPatch()
obj = patch.place(matrix)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('matrix')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:3,outlettype:["dictionary","",""],patching_rect:[80,80,41,22],text:"matrix"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},le={code:`import maxpylang as mp
from maxpylang.objects import maxurl

patch = mp.MaxPatch()
obj = patch.place(maxurl)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('maxurl')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["dictionary",""],patching_rect:[80,80,45,22],text:"maxurl"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},pe={code:`import maxpylang as mp
from maxpylang.objects import menubar

patch = mp.MaxPatch()
obj = patch.place(menubar)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('menubar')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["int","int","int","int"],patching_rect:[80,80,56,22],save:["#N","menubar",4,0,";","#X","about","About","Max",";","#X","closeitem",";","#X","end",";"],text:"menubar"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ce={code:`import maxpylang as mp
from maxpylang.objects import midiflush

patch = mp.MaxPatch()
obj = patch.place(midiflush)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('midiflush')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["int"],patching_rect:[80,80,56,22],text:"midiflush"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},re={code:`import maxpylang as mp
from maxpylang.objects import midiin

patch = mp.MaxPatch()
obj = patch.place(midiin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('midiin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["int"],patching_rect:[80,80,40,22],text:"midiin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},be={code:`import maxpylang as mp
from maxpylang.objects import midiinfo

patch = mp.MaxPatch()
obj = patch.place(midiinfo)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('midiinfo')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,50,22],text:"midiinfo"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},de={code:`import maxpylang as mp
from maxpylang.objects import midiout

patch = mp.MaxPatch()
obj = patch.place(midiout)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('midiout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,47,22],text:"midiout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},me={code:`import maxpylang as mp
from maxpylang.objects import midiselect

patch = mp.MaxPatch()
obj = patch.place(midiselect)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('midiselect')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:8,outlettype:["","","","int","int","","int","int"],patching_rect:[80,80,50,22],text:"midiselect"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},he={code:`import maxpylang as mp
from maxpylang.objects import modifiers

patch = mp.MaxPatch()
obj = patch.place(modifiers)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('modifiers')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:5,outlettype:["int","int","int","int","int"],patching_rect:[80,80,57,22],text:"modifiers"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ue={code:`import maxpylang as mp
from maxpylang.objects import mousefilter

patch = mp.MaxPatch()
obj = patch.place(mousefilter)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mousefilter')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,67,22],text:"mousefilter"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},_e={code:`import maxpylang as mp
from maxpylang.objects import mousestate

patch = mp.MaxPatch()
obj = patch.place(mousestate)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mousestate')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:5,outlettype:["int","int","int","int","int"],patching_rect:[80,80,71,22],text:"mousestate"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ge={code:`import maxpylang as mp
from maxpylang.objects import movie

patch = mp.MaxPatch()
obj = patch.place(movie)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('movie')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["int","int","int"],patching_rect:[80,80,41,22],saved_object_attributes:{name:""},text:"movie"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},fe={code:`import maxpylang as mp
from maxpylang.objects import mpeconfig

patch = mp.MaxPatch()
obj = patch.place(mpeconfig)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mpeconfig')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int","mpeevent"],patching_rect:[80,80,64,22],text:"mpeconfig"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ve={code:`import maxpylang as mp
from maxpylang.objects import mpeformat

patch = mp.MaxPatch()
obj = patch.place(mpeformat)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mpeformat')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:16,numoutlets:2,outlettype:["int","mpeevent"],patching_rect:[80,80,66,22],text:"mpeformat"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},xe={code:`import maxpylang as mp
from maxpylang.objects import mpeparse

patch = mp.MaxPatch()
obj = patch.place(mpeparse)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mpeparse')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:10,outlettype:["","","","","int","","int","int","int",""],patching_rect:[80,80,62,22],text:"mpeparse"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},je={code:`import maxpylang as mp
from maxpylang.objects import mtr

patch = mp.MaxPatch()
obj = patch.place(mtr)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mtr')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,26,22],saved_object_attributes:{embed:0},text:"mtr"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ye={code:`import maxpylang as mp
from maxpylang.objects import multirange

patch = mp.MaxPatch()
obj = patch.place(multirange)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('multirange')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"multirange",numinlets:1,numoutlets:4,outlettype:["float","","","bang"],parameter_enable:0,patching_rect:[80,80,200,100],text:"multirange"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},we={code:`import maxpylang as mp
from maxpylang.objects import mxj

patch = mp.MaxPatch()
obj = patch.place(mxj('myname'))[0]
# it has no inlets or outlets: it works on its own
patch.save('mxj')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:0,patching_rect:[80,80,27,22],text:"mxj myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ze={code:`import maxpylang as mp
from maxpylang.objects import next_

patch = mp.MaxPatch()
obj = patch.place(next_)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('next_')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["bang","bang"],patching_rect:[80,80,31,22],text:"next"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ke={code:`import maxpylang as mp
from maxpylang.objects import nodes

patch = mp.MaxPatch()
obj = patch.place(nodes)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('nodes')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"nodes",nodesnames:["1"],nsize:[.2],numinlets:1,numoutlets:3,outlettype:["","",""],parameter_enable:0,patching_rect:[80,80,100,100],text:"nodes",xplace:[.083333333333333],yplace:[.083333333333333]}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ae={code:`import maxpylang as mp
from maxpylang.objects import noteout

patch = mp.MaxPatch()
obj = patch.place(noteout)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('noteout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:0,patching_rect:[80,80,49,22],text:"noteout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Me={code:`import maxpylang as mp
from maxpylang.objects import nrpnin

patch = mp.MaxPatch()
obj = patch.place(nrpnin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('nrpnin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["int","int","int","int"],patching_rect:[80,80,42,22],text:"nrpnin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Pe={code:`import maxpylang as mp
from maxpylang.objects import nrpnout

patch = mp.MaxPatch()
obj = patch.place(nrpnout)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('nrpnout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:["int"],patching_rect:[80,80,49,22],text:"nrpnout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},qe={code:`import maxpylang as mp
from maxpylang.objects import numkey

patch = mp.MaxPatch()
obj = patch.place(numkey)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('numkey')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int","int"],patching_rect:[80,80,51,22],text:"numkey"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Xe={code:`import maxpylang as mp
from maxpylang.objects import onecopy

patch = mp.MaxPatch()
obj = patch.place(onecopy)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('onecopy')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,54,22],text:"onecopy"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ne={code:`import maxpylang as mp
from maxpylang.objects import opendialog

patch = mp.MaxPatch()
obj = patch.place(opendialog)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('opendialog')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","bang"],patching_rect:[80,80,67,22],text:"opendialog"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ve={code:`import maxpylang as mp
from maxpylang.objects import out

patch = mp.MaxPatch()
obj = patch.place(out)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('out')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,25,22],saved_object_attributes:{attr_comment:""},text:"out"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},$e={code:`import maxpylang as mp
from maxpylang.objects import outlet

patch = mp.MaxPatch()
obj = patch.place(outlet)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('outlet')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{comment:"",id:"obj-1",index:0,maxclass:"outlet",numinlets:1,numoutlets:0,patching_rect:[80,80,30,30],text:"outlet"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Te={code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('past 1 2 3')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('past')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["bang"],patching_rect:[80,80,31,22],text:"past 1 2 3"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ce={code:`import maxpylang as mp
from maxpylang.objects import patcher

patch = mp.MaxPatch()
obj = patch.place(patcher)[0]
# it has no inlets or outlets: it works on its own
patch.save('patcher')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:0,patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[59,106,640,480],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0,visible:1},patching_rect:[80,80,49,22],saved_object_attributes:{description:"",digest:"",globalpatchername:"",tags:""},text:"patcher"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},De={code:`import maxpylang as mp
from maxpylang.objects import patcherargs

patch = mp.MaxPatch()
obj = patch.place(patcherargs)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patcherargs')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,72,22],text:"patcherargs"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Qe={code:`import maxpylang as mp
from maxpylang.objects import pattr

patch = mp.MaxPatch()
obj = patch.place(pattr)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pattr')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,33,22],restore:[0],saved_object_attributes:{parameter_enable:0,parameter_mappable:0},text:"pattr",varname:"u286002759"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Se={code:`import maxpylang as mp
from maxpylang.objects import pattrforward

patch = mp.MaxPatch()
obj = patch.place(pattrforward)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pattrforward')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,73,22],text:"pattrforward"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Be={code:`import maxpylang as mp
from maxpylang.objects import pattrhub

patch = mp.MaxPatch()
obj = patch.place(pattrhub)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pattrhub')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,53,22],text:"pattrhub"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ee={code:`import maxpylang as mp
from maxpylang.objects import pattrmarker

patch = mp.MaxPatch()
obj = patch.place(pattrmarker('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pattrmarker')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,70,22],text:"pattrmarker myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Fe={code:`import maxpylang as mp
from maxpylang.objects import pattrstorage

patch = mp.MaxPatch()
obj = patch.place(pattrstorage)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pattrstorage')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,73,22],saved_object_attributes:{client_rect:[100,100,500,600],parameter_enable:0,parameter_mappable:0,storage_rect:[200,200,800,500]},text:"pattrstorage",varname:"u637002763"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ge={code:`import maxpylang as mp
from maxpylang.objects import pcontrol

patch = mp.MaxPatch()
obj = patch.place(pcontrol)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pcontrol')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,51,22],text:"pcontrol"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},He={code:`import maxpylang as mp
from maxpylang.objects import pgmout

patch = mp.MaxPatch()
obj = patch.place(pgmout)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('pgmout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:0,patching_rect:[80,80,49,22],text:"pgmout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ie={code:`import maxpylang as mp
from maxpylang.objects import pictctrl

patch = mp.MaxPatch()
obj = patch.place(pictctrl)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pictctrl')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{clickedimage:1,id:"obj-1",maxclass:"pictctrl",numinlets:1,numoutlets:1,outlettype:["int"],parameter_enable:0,patching_rect:[80,80,20,20],text:"pictctrl"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Je={code:`import maxpylang as mp
from maxpylang.objects import playbar

patch = mp.MaxPatch()
obj = patch.place(playbar)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('playbar')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"playbar",numinlets:1,numoutlets:2,outlettype:["","int"],patching_rect:[80,80,320,16],text:"playbar"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ke={code:`import maxpylang as mp
from maxpylang.objects import poltocar

patch = mp.MaxPatch()
obj = patch.place(poltocar)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('poltocar')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["float","float"],patching_rect:[80,80,51,22],text:"poltocar"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Le={code:`import maxpylang as mp
from maxpylang.objects import poly

patch = mp.MaxPatch()
obj = patch.place(poly)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('poly')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:4,outlettype:["int","int","int","list"],patching_rect:[80,80,31,22],text:"poly"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Oe={code:`import maxpylang as mp
from maxpylang.objects import polyin

patch = mp.MaxPatch()
obj = patch.place(polyin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('polyin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["int","int","int"],patching_rect:[80,80,40,22],text:"polyin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Re={code:`import maxpylang as mp
from maxpylang.objects import polymidiin

patch = mp.MaxPatch()
obj = patch.place(polymidiin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('polymidiin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:["int"],patching_rect:[80,80,62,22],text:"polymidiin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ue={code:`import maxpylang as mp
from maxpylang.objects import polyout

patch = mp.MaxPatch()
obj = patch.place(polyout)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('polyout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:0,patching_rect:[80,80,47,22],text:"polyout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},We={code:`import maxpylang as mp
from maxpylang.objects import pong

patch = mp.MaxPatch()
obj = patch.place(pong)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pong')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:[""],patching_rect:[80,80,35,22],text:"pong"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ye={code:`import maxpylang as mp
from maxpylang.objects import preset

patch = mp.MaxPatch()
obj = patch.place(preset)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('preset')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"preset",numinlets:1,numoutlets:5,outlettype:["preset","int","preset","int",""],patching_rect:[80,80,100,40],text:"preset"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ze={code:`import maxpylang as mp
from maxpylang.objects import print_

patch = mp.MaxPatch()
obj = patch.place(print_)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('print_')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,32,22],text:"print"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},et={code:`import maxpylang as mp
from maxpylang.objects import prob

patch = mp.MaxPatch()
obj = patch.place(prob)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('prob')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int","bang"],patching_rect:[80,80,33,22],save:["#N","prob",";"],text:"prob"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},tt={code:`import maxpylang as mp
from maxpylang.objects import pvar

patch = mp.MaxPatch()
obj = patch.place(pvar)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pvar')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,32,22],text:"pvar"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},nt={code:`import maxpylang as mp
from maxpylang.objects import qlim

patch = mp.MaxPatch()
obj = patch.place(qlim)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('qlim')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,31,22],text:"qlim"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ot={code:`import maxpylang as mp
from maxpylang.objects import qlist

patch = mp.MaxPatch()
obj = patch.place(qlist)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('qlist')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","bang","bang"],patching_rect:[80,80,30,22],save:["#N","qlist",";"],text:"qlist"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},at={code:`import maxpylang as mp
from maxpylang.objects import quickthresh

patch = mp.MaxPatch()
obj = patch.place(quickthresh)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('quickthresh')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:[""],patching_rect:[80,80,70,22],text:"quickthresh"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},it={code:`import maxpylang as mp
from maxpylang.objects import regexp

patch = mp.MaxPatch()
obj = patch.place(regexp)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('regexp')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:5,outlettype:["","","","",""],patching_rect:[80,80,45,22],text:"regexp"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},st={code:`import maxpylang as mp
from maxpylang.objects import relativepath

patch = mp.MaxPatch()
obj = patch.place(relativepath)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('relativepath')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,71,22],text:"relativepath"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},lt={code:`import maxpylang as mp
from maxpylang.objects import rpnin

patch = mp.MaxPatch()
obj = patch.place(rpnin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('rpnin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["int","int","int","int"],patching_rect:[80,80,35,22],text:"rpnin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},pt={code:`import maxpylang as mp
from maxpylang.objects import rpnout

patch = mp.MaxPatch()
obj = patch.place(rpnout)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('rpnout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:["int"],patching_rect:[80,80,43,22],text:"rpnout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ct={code:`import maxpylang as mp
from maxpylang.objects import rtin

patch = mp.MaxPatch()
obj = patch.place(rtin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('rtin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["int"],patching_rect:[80,80,25,22],text:"rtin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},rt={code:`import maxpylang as mp
from maxpylang.objects import savebang

patch = mp.MaxPatch()
obj = patch.place(savebang)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('savebang')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["bang"],patching_rect:[80,80,61,22],text:"savebang"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},bt={code:`import maxpylang as mp
from maxpylang.objects import savedialog

patch = mp.MaxPatch()
obj = patch.place(savedialog)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('savedialog')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","","bang"],patching_rect:[80,80,66,22],text:"savedialog"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},dt={code:`import maxpylang as mp
from maxpylang.objects import screensize

patch = mp.MaxPatch()
obj = patch.place(screensize)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('screensize')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list","list"],patching_rect:[80,80,66,22],text:"screensize"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},mt={code:`import maxpylang as mp
from maxpylang.objects import seq

patch = mp.MaxPatch()
obj = patch.place(seq)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('seq')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["int","bang",""],patching_rect:[80,80,28,22],text:"seq"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ht={code:`import maxpylang as mp
from maxpylang.objects import serial

patch = mp.MaxPatch()
obj = patch.place(serial('a'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('serial')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int",""],patching_rect:[80,80,37,22],text:"serial a"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ut={code:`import maxpylang as mp
from maxpylang.objects import setclock

patch = mp.MaxPatch()
obj = patch.place(setclock('myclock', 'mul'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('setclock')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,52,22],text:"setclock myclock mul"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},_t={code:`import maxpylang as mp
from maxpylang.objects import slide

patch = mp.MaxPatch()
obj = patch.place(slide)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('slide')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["float"],patching_rect:[80,80,33,22],text:"slide"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},gt={code:`import maxpylang as mp
from maxpylang.objects import sprintf

patch = mp.MaxPatch()
obj = patch.place(sprintf('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sprintf')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,41,22],text:"sprintf myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ft={code:`import maxpylang as mp
from maxpylang.objects import standalone

patch = mp.MaxPatch()
obj = patch.place(standalone)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('standalone')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,67,22],saved_object_attributes:{allwindowsactive:0,appicon_mac:"",appicon_win:"",audiosupport:1,bundleidentifier:"com.mycompany.myprogram",cantclosetoplevelpatchers:1,cefsupport:1,copysupport:1,database:0,extensions:1,gensupport:1,midisupport:1,noloadbangdefeating:0,overdrive:0,preffilename:"Max 8 Preferences",searchformissingfiles:1,statusvisible:1,usesearchpath:0},text:"standalone"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},vt={code:`import maxpylang as mp
from maxpylang.objects import strippath

patch = mp.MaxPatch()
obj = patch.place(strippath)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('strippath')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","int"],patching_rect:[80,80,55,22],text:"strippath"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},xt={code:`import maxpylang as mp
from maxpylang.objects import substitute

patch = mp.MaxPatch()
obj = patch.place(substitute)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('substitute')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,60,22],text:"substitute"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},jt={code:`import maxpylang as mp
from maxpylang.objects import suckah

patch = mp.MaxPatch()
obj = patch.place(suckah)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('suckah')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"suckah",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,100,100],text:"suckah"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},yt={code:`import maxpylang as mp
from maxpylang.objects import suspend

patch = mp.MaxPatch()
obj = patch.place(suspend)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('suspend')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["int"],patching_rect:[80,80,54,22],text:"suspend"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},wt={code:`import maxpylang as mp
from maxpylang.objects import sustain

patch = mp.MaxPatch()
obj = patch.place(sustain)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sustain')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["int","int"],patching_rect:[80,80,47,22],text:"sustain"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},zt={code:`import maxpylang as mp
from maxpylang.objects import swatch

patch = mp.MaxPatch()
obj = patch.place(swatch)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('swatch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"swatch",numinlets:3,numoutlets:2,outlettype:["","float"],parameter_enable:0,patching_rect:[80,80,128,32],saturation:1,text:"swatch"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},kt={code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('sxformat 1 2 3')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sxformat')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["int"],patching_rect:[80,80,55,22],text:"sxformat 1 2 3"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},At={code:`import maxpylang as mp
from maxpylang.objects import sysexin

patch = mp.MaxPatch()
obj = patch.place(sysexin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sysexin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["int"],patching_rect:[80,80,49,22],text:"sysexin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Mt={code:`import maxpylang as mp
from maxpylang.objects import text

patch = mp.MaxPatch()
obj = patch.place(text)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('text')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","bang","int"],patching_rect:[80,80,28,22],text:"text"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Pt={code:`import maxpylang as mp
from maxpylang.objects import textbutton

patch = mp.MaxPatch()
obj = patch.place(textbutton)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('textbutton')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"textbutton",numinlets:1,numoutlets:3,outlettype:["","","int"],parameter_enable:0,patching_rect:[80,80,100,20],text:"textbutton"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},qt={code:`import maxpylang as mp
from maxpylang.objects import textedit

patch = mp.MaxPatch()
obj = patch.place(textedit)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('textedit')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"textedit",numinlets:1,numoutlets:4,outlettype:["","int","",""],parameter_enable:0,patching_rect:[80,80,100,50],text:"textedit"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Xt={code:`import maxpylang as mp
from maxpylang.objects import themecolor

patch = mp.MaxPatch()
obj = patch.place(themecolor)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('themecolor')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list","bang"],patching_rect:[80,80,68,22],text:"themecolor"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Nt={code:`import maxpylang as mp
from maxpylang.objects import thispatcher

patch = mp.MaxPatch()
obj = patch.place(thispatcher)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('thispatcher')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,67,22],save:["#N","thispatcher",";","#Q","end",";"],text:"thispatcher"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Vt={code:`import maxpylang as mp
from maxpylang.objects import timepoint

patch = mp.MaxPatch()
obj = patch.place(timepoint(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('timepoint')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["bang"],patching_rect:[80,80,57,22],text:"timepoint 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},$t={code:`import maxpylang as mp
from maxpylang.objects import timer

patch = mp.MaxPatch()
obj = patch.place(timer)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('timer')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["float",""],patching_rect:[80,80,35,22],text:"timer"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Tt={code:`import maxpylang as mp
from maxpylang.objects import togedge

patch = mp.MaxPatch()
obj = patch.place(togedge)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('togedge')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["bang","bang"],patching_rect:[80,80,52,22],text:"togedge"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ct={code:`import maxpylang as mp
from maxpylang.objects import touchin

patch = mp.MaxPatch()
obj = patch.place(touchin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('touchin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int","int"],patching_rect:[80,80,47,22],text:"touchin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Dt={code:`import maxpylang as mp
from maxpylang.objects import touchout

patch = mp.MaxPatch()
obj = patch.place(touchout)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('touchout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:0,patching_rect:[80,80,55,22],text:"touchout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Qt={code:`import maxpylang as mp
from maxpylang.objects import translate

patch = mp.MaxPatch()
obj = patch.place(translate)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('translate')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,55,22],text:"translate"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},St={code:`import maxpylang as mp
from maxpylang.objects import transport

patch = mp.MaxPatch()
obj = patch.place(transport)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('transport')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:9,outlettype:["int","int","float","float","float","","int","float",""],patching_rect:[80,80,56,22],text:"transport"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Bt={code:`import maxpylang as mp
from maxpylang.objects import ubutton

patch = mp.MaxPatch()
obj = patch.place(ubutton)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('ubutton')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{handoff:"",id:"obj-1",maxclass:"ubutton",numinlets:1,numoutlets:4,outlettype:["bang","bang","","int"],parameter_enable:0,patching_rect:[80,80,33,42],text:"ubutton"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Et={code:`import maxpylang as mp
from maxpylang.objects import udpreceive

patch = mp.MaxPatch()
obj = patch.place(udpreceive(7400))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('udpreceive')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,67,22],text:"udpreceive 7400"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ft={code:`import maxpylang as mp
from maxpylang.objects import udpsend

patch = mp.MaxPatch()
obj = patch.place(udpsend('localhost', 7400))[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('udpsend')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,55,22],text:"udpsend localhost 7400"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Gt={code:`import maxpylang as mp
from maxpylang.objects import universal

patch = mp.MaxPatch()
obj = patch.place(universal)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('universal')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,57,22],text:"universal"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ht={code:`import maxpylang as mp
from maxpylang.objects import unjoin

patch = mp.MaxPatch()
obj = patch.place(unjoin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('unjoin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,41,22],text:"unjoin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},It={code:`import maxpylang as mp
from maxpylang.objects import vdp

patch = mp.MaxPatch()
obj = patch.place(vdp)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('vdp')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:4,outlettype:["","bang","int",""],patching_rect:[80,80,28,22],text:"vdp"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Jt={code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('vexpr $i1 + 1')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('vexpr')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,38,22],text:"vexpr $i1 + 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Kt={code:`import maxpylang as mp
from maxpylang.objects import vstscan

patch = mp.MaxPatch()
obj = patch.place(vstscan)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('vstscan')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,49,22],text:"vstscan"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Lt={code:`import maxpylang as mp
from maxpylang.objects import when

patch = mp.MaxPatch()
obj = patch.place(when)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('when')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list","float"],patching_rect:[80,80,37,22],text:"when"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ot={code:`import maxpylang as mp
from maxpylang.objects import xbendin

patch = mp.MaxPatch()
obj = patch.place(xbendin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('xbendin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int","int"],patching_rect:[80,80,51,22],text:"xbendin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Rt={code:`import maxpylang as mp
from maxpylang.objects import xbendout

patch = mp.MaxPatch()
obj = patch.place(xbendout('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('xbendout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["int"],patching_rect:[80,80,58,22],text:"xbendout myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Ut={code:`import maxpylang as mp
from maxpylang.objects import xctlin

patch = mp.MaxPatch()
obj = patch.place(xctlin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('xctlin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["int","int","int"],patching_rect:[80,80,36,22],text:"xctlin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Wt={code:`import maxpylang as mp
from maxpylang.objects import xctlout

patch = mp.MaxPatch()
obj = patch.place(xctlout)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('xctlout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["int"],patching_rect:[80,80,43,22],text:"xctlout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Yt={code:`import maxpylang as mp
from maxpylang.objects import xmidiin

patch = mp.MaxPatch()
obj = patch.place(xmidiin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('xmidiin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int",""],patching_rect:[80,80,46,22],text:"xmidiin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},Zt={code:`import maxpylang as mp
from maxpylang.objects import xnotein

patch = mp.MaxPatch()
obj = patch.place(xnotein)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('xnotein')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["int","int","int","int"],patching_rect:[80,80,47,22],text:"xnotein"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},en={code:`import maxpylang as mp
from maxpylang.objects import xnoteout

patch = mp.MaxPatch()
obj = patch.place(xnoteout)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('xnoteout')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:["int"],patching_rect:[80,80,55,22],text:"xnoteout"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},tn={code:`import maxpylang as mp
from maxpylang.objects import zl

patch = mp.MaxPatch()
obj = patch.place(zl('group'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,18,22],text:"zl group"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},nn={"!=~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('!=~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,26,22],text:"!=~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"%~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('%~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,26,22],text:"%~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"<<":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('<<')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["int"],patching_rect:[80,80,23,22],text:"<<"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"<=~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('<=~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,30,22],text:"<=~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"<~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('<~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,23,22],text:"<~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"==~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('==~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,30,22],text:"==~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},">=~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('>=~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,30,22],text:">=~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},">>":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('>>')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["int"],patching_rect:[80,80,23,22],text:">>"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},">~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('>~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,23,22],text:">~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},absolutepath:e,"acosh~":{code:`import maxpylang as mp
from maxpylang.objects import acosh_tilde

patch = mp.MaxPatch()
obj = patch.place(acosh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('acosh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,48,22],text:"acosh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"acos~":{code:`import maxpylang as mp
from maxpylang.objects import acos_tilde

patch = mp.MaxPatch()
obj = patch.place(acos_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('acos_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,41,22],text:"acos~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},active:t,"adc~":{code:`import maxpylang as mp
from maxpylang.objects import adc_tilde

patch = mp.MaxPatch()
obj = patch.place(adc_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('adc_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,35,22],text:"adc~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"adoutput~":{code:`import maxpylang as mp
from maxpylang.objects import adoutput_tilde

patch = mp.MaxPatch()
obj = patch.place(adoutput_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('adoutput_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,62,22],text:"adoutput~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},adstatus:n,"amxd~":{code:`import maxpylang as mp
from maxpylang.objects import amxd_tilde

patch = mp.MaxPatch()
obj = patch.place(amxd_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('amxd_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{autosave:1,bgmode:1,border:0,clickthrough:0,enablehscroll:0,enablevscroll:0,id:"obj-1",lockeddragscroll:0,lockedsize:0,maxclass:"newobj",numinlets:3,numoutlets:4,offset:[0,0],outlettype:["signal","signal","",""],patching_rect:[80,80,45,22],saved_attribute_attributes:{valueof:{parameter_invisible:1,parameter_longname:"amxd~",parameter_shortname:"amxd~",parameter_type:3}},saved_object_attributes:{parameter_enable:1,patchername:"",patchername_fallback:"/Volumes/<none>/"},text:"amxd~",varname:"amxd~",viewvisibility:0}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"asinh~":{code:`import maxpylang as mp
from maxpylang.objects import asinh_tilde

patch = mp.MaxPatch()
obj = patch.place(asinh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('asinh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,44,22],text:"asinh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"asin~":{code:`import maxpylang as mp
from maxpylang.objects import asin_tilde

patch = mp.MaxPatch()
obj = patch.place(asin_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('asin_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,38,22],text:"asin~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"atan2~":{code:`import maxpylang as mp
from maxpylang.objects import atan2_tilde

patch = mp.MaxPatch()
obj = patch.place(atan2_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('atan2_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,46,22],text:"atan2~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"atanh~":{code:`import maxpylang as mp
from maxpylang.objects import atanh_tilde

patch = mp.MaxPatch()
obj = patch.place(atanh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('atanh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,46,22],text:"atanh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"atan~":{code:`import maxpylang as mp
from maxpylang.objects import atan_tilde

patch = mp.MaxPatch()
obj = patch.place(atan_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('atan_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,39,22],text:"atan~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"atodb~":{code:`import maxpylang as mp
from maxpylang.objects import atodb_tilde

patch = mp.MaxPatch()
obj = patch.place(atodb_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('atodb_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,46,22],text:"atodb~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},attrui:o,autopattr:a,"average~":{code:`import maxpylang as mp
from maxpylang.objects import average_tilde

patch = mp.MaxPatch()
obj = patch.place(average_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('average_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,59,22],text:"average~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"begin~":{code:`import maxpylang as mp
from maxpylang.objects import begin_tilde

patch = mp.MaxPatch()
obj = patch.place(begin_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('begin_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,45,22],text:"begin~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},bendout:i,bgcolor:s,"bitand~":{code:`import maxpylang as mp
from maxpylang.objects import bitand_tilde

patch = mp.MaxPatch()
obj = patch.place(bitand_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('bitand_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,48,22],text:"bitand~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"bitnot~":{code:`import maxpylang as mp
from maxpylang.objects import bitnot_tilde

patch = mp.MaxPatch()
obj = patch.place(bitnot_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('bitnot_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,45,22],text:"bitnot~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"bitor~":{code:`import maxpylang as mp
from maxpylang.objects import bitor_tilde

patch = mp.MaxPatch()
obj = patch.place(bitor_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('bitor_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,39,22],text:"bitor~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"bitsafe~":{code:`import maxpylang as mp
from maxpylang.objects import bitsafe_tilde

patch = mp.MaxPatch()
obj = patch.place(bitsafe_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('bitsafe_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,51,22],text:"bitsafe~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"bitshift~":{code:`import maxpylang as mp
from maxpylang.objects import bitshift_tilde

patch = mp.MaxPatch()
obj = patch.place(bitshift_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('bitshift_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,50,22],text:"bitshift~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"bitxor~":{code:`import maxpylang as mp
from maxpylang.objects import bitxor_tilde

patch = mp.MaxPatch()
obj = patch.place(bitxor_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('bitxor_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,45,22],text:"bitxor~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},bline:l,borax:p,bpatcher:c,"buffir~":{code:`import maxpylang as mp
from maxpylang.objects import buffir_tilde

patch = mp.MaxPatch()
obj = patch.place(buffir_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('buffir_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,42,22],text:"buffir~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},capture:r,"capture~":{code:`import maxpylang as mp
from maxpylang.objects import capture_tilde

patch = mp.MaxPatch()
obj = patch.place(capture_tilde)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('capture_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,56,22],text:"capture~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},cartopol:b,"cartopol~":{code:`import maxpylang as mp
from maxpylang.objects import cartopol_tilde

patch = mp.MaxPatch()
obj = patch.place(cartopol_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cartopol_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,58,22],text:"cartopol~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"cascade~":{code:`import maxpylang as mp
from maxpylang.objects import cascade_tilde

patch = mp.MaxPatch()
obj = patch.place(cascade_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cascade_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,60,22],text:"cascade~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"change~":{code:`import maxpylang as mp
from maxpylang.objects import change_tilde

patch = mp.MaxPatch()
obj = patch.place(change_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('change_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,55,22],text:"change~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},chooser:d,"chucker~":{code:`import maxpylang as mp
from maxpylang.objects import chucker_tilde

patch = mp.MaxPatch()
obj = patch.place(chucker_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('chucker_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:3,outlettype:["signal","signal","signal"],patching_rect:[80,80,50,22],text:"chucker~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"click~":{code:`import maxpylang as mp
from maxpylang.objects import click_tilde

patch = mp.MaxPatch()
obj = patch.place(click_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('click_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,39,22],text:"click~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},clip:m,closebang:h,colorpicker:u,combine:_,conformpath:g,console:f,"cosh~":{code:`import maxpylang as mp
from maxpylang.objects import cosh_tilde

patch = mp.MaxPatch()
obj = patch.place(cosh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cosh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,41,22],text:"cosh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"cosx~":{code:`import maxpylang as mp
from maxpylang.objects import cosx_tilde

patch = mp.MaxPatch()
obj = patch.place(cosx_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cosx_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,40,22],text:"cosx~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"cos~":{code:`import maxpylang as mp
from maxpylang.objects import cos_tilde

patch = mp.MaxPatch()
obj = patch.place(cos_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cos_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,34,22],text:"cos~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"count~":{code:`import maxpylang as mp
from maxpylang.objects import count_tilde

patch = mp.MaxPatch()
obj = patch.place(count_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('count_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,45,22],text:"count~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},cpuclock:v,crosspatch:x,ctlout:j,"cverb~":{code:`import maxpylang as mp
from maxpylang.objects import cverb_tilde

patch = mp.MaxPatch()
obj = patch.place(cverb_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('cverb_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,50,22],text:"cverb~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},cycle:y,"dac~":{code:`import maxpylang as mp
from maxpylang.objects import dac_tilde

patch = mp.MaxPatch()
obj = patch.place(dac_tilde)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('dac_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:0,patching_rect:[80,80,35,22],text:"dac~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"dbtoa~":{code:`import maxpylang as mp
from maxpylang.objects import dbtoa_tilde

patch = mp.MaxPatch()
obj = patch.place(dbtoa_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('dbtoa_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,46,22],text:"dbtoa~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"ddg.mono":{code:`import maxpylang as mp
from maxpylang.objects import ddg_mono

patch = mp.MaxPatch()
obj = patch.place(ddg_mono)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('ddg_mono')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["int","int"],patching_rect:[80,80,50,22],text:"ddg.mono"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},decode:w,defer:z,deferlow:k,"delta~":{code:`import maxpylang as mp
from maxpylang.objects import delta_tilde

patch = mp.MaxPatch()
obj = patch.place(delta_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('delta_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,42,22],text:"delta~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},detonate:A,dialog:M,"dict.group":{code:`import maxpylang as mp
from maxpylang.objects import dict_group

patch = mp.MaxPatch()
obj = patch.place(dict_group)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('dict_group')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["dictionary"],patching_rect:[80,80,61,22],text:"dict.group"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"dict.print":{code:`import maxpylang as mp
from maxpylang.objects import dict_print

patch = mp.MaxPatch()
obj = patch.place(dict_print)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('dict_print')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,54,22],text:"dict.print"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"dict.slice":{code:`import maxpylang as mp
from maxpylang.objects import dict_slice

patch = mp.MaxPatch()
obj = patch.place(dict_slice)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('dict_slice')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["dictionary","dictionary"],patching_rect:[80,80,55,22],text:"dict.slice"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"dict.view":{code:`import maxpylang as mp
from maxpylang.objects import dict_view

patch = mp.MaxPatch()
obj = patch.place(dict_view)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('dict_view')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"dict.view",numinlets:1,numoutlets:0,patching_rect:[80,80,100,100],text:"dict.view"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"downsamp~":{code:`import maxpylang as mp
from maxpylang.objects import downsamp_tilde

patch = mp.MaxPatch()
obj = patch.place(downsamp_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('downsamp_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,74,22],text:"downsamp~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},dropfile:P,"dspstate~":{code:`import maxpylang as mp
from maxpylang.objects import dspstate_tilde

patch = mp.MaxPatch()
obj = patch.place(dspstate_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('dspstate_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["int","float","int","int"],patching_rect:[80,80,61,22],text:"dspstate~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"dsptime~":{code:`import maxpylang as mp
from maxpylang.objects import dsptime_tilde

patch = mp.MaxPatch()
obj = patch.place(dsptime_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('dsptime_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["float"],patching_rect:[80,80,58,22],text:"dsptime~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},error:q,"ezadc~":{code:`import maxpylang as mp
from maxpylang.objects import ezadc_tilde

patch = mp.MaxPatch()
obj = patch.place(ezadc_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('ezadc_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"ezadc~",numinlets:1,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,45,45],text:"ezadc~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"fbinshift~":{code:`import maxpylang as mp
from maxpylang.objects import fbinshift_tilde

patch = mp.MaxPatch()
obj = patch.place(fbinshift_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fbinshift_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,57,22],text:"fbinshift~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"fffb~":{code:`import maxpylang as mp
from maxpylang.objects import fffb_tilde

patch = mp.MaxPatch()
obj = patch.place(fffb_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fffb_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,32,22],text:"fffb~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"fftinfo~":{code:`import maxpylang as mp
from maxpylang.objects import fftinfo_tilde

patch = mp.MaxPatch()
obj = patch.place(fftinfo_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fftinfo_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["int","int","int","int"],patching_rect:[80,80,45,22],text:"fftinfo~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"fftin~":{code:`import maxpylang as mp
from maxpylang.objects import fftin_tilde

patch = mp.MaxPatch()
obj = patch.place(fftin_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fftin_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["signal","signal","signal"],patching_rect:[80,80,35,22],text:"fftin~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"fftout~":{code:`import maxpylang as mp
from maxpylang.objects import fftout_tilde

patch = mp.MaxPatch()
obj = patch.place(fftout_tilde(1))[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('fftout_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:0,patching_rect:[80,80,42,22],text:"fftout~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"fft~":{code:`import maxpylang as mp
from maxpylang.objects import fft_tilde

patch = mp.MaxPatch()
obj = patch.place(fft_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fft_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:3,outlettype:["signal","signal","signal"],patching_rect:[80,80,25,22],text:"fft~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},filedate:X,filein:N,filepath:V,filewatch:$,"filtercoeff~":{code:`import maxpylang as mp
from maxpylang.objects import filtercoeff_tilde

patch = mp.MaxPatch()
obj = patch.place(filtercoeff_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('filtercoeff_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:5,outlettype:["signal","signal","signal","signal","signal"],patching_rect:[80,80,64,22],text:"filtercoeff~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},filterdesign:T,filterdetail:C,"filtergraph~":{code:`import maxpylang as mp
from maxpylang.objects import filtergraph_tilde

patch = mp.MaxPatch()
obj = patch.place(filtergraph_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('filtergraph_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{fontface:0,id:"obj-1",linmarkers:[0,11025,16537.5],logmarkers:[0,100,1e3,1e4],maxclass:"filtergraph~",nfilters:1,numinlets:8,numoutlets:7,outlettype:["list","float","float","float","float","list","int"],parameter_enable:0,patching_rect:[80,80,256,128],setfilter:[0,5,1,0,0,40,1,2.5,0,0,0,0,0,0],text:"filtergraph~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},folder:D,follow:Q,fontlist:S,fpic:B,"frameaccum~":{code:`import maxpylang as mp
from maxpylang.objects import frameaccum_tilde

patch = mp.MaxPatch()
obj = patch.place(frameaccum_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('frameaccum_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,82,22],text:"frameaccum~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"frameaverage~":{code:`import maxpylang as mp
from maxpylang.objects import frameaverage_tilde

patch = mp.MaxPatch()
obj = patch.place(frameaverage_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('frameaverage_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,90,22],text:"frameaverage~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"framedelta~":{code:`import maxpylang as mp
from maxpylang.objects import framedelta_tilde

patch = mp.MaxPatch()
obj = patch.place(framedelta_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('framedelta_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,72,22],text:"framedelta~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"framesmooth~":{code:`import maxpylang as mp
from maxpylang.objects import framesmooth_tilde

patch = mp.MaxPatch()
obj = patch.place(framesmooth_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('framesmooth_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,86,22],text:"framesmooth~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"framesnap~":{code:`import maxpylang as mp
from maxpylang.objects import framesnap_tilde

patch = mp.MaxPatch()
obj = patch.place(framesnap_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('framesnap_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,72,22],text:"framesnap~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"frame~":{code:`import maxpylang as mp
from maxpylang.objects import frame_tilde

patch = mp.MaxPatch()
obj = patch.place(frame_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('frame_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,46,22],text:"frame~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},freebang:E,"freqshift~":{code:`import maxpylang as mp
from maxpylang.objects import freqshift_tilde

patch = mp.MaxPatch()
obj = patch.place(freqshift_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('freqshift_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,58,22],text:"freqshift~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},fswap:F,"ftom~":{code:`import maxpylang as mp
from maxpylang.objects import ftom_tilde

patch = mp.MaxPatch()
obj = patch.place(ftom_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('ftom_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,39,22],text:"ftom~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},function:{code:`import maxpylang as mp
from maxpylang.objects import function

patch = mp.MaxPatch()
obj = patch.place(function)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('function')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"function",numinlets:1,numoutlets:4,outlettype:["float","","","bang"],parameter_enable:0,patching_rect:[80,80,200,100],text:"function"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"fzero~":{code:`import maxpylang as mp
from maxpylang.objects import fzero_tilde

patch = mp.MaxPatch()
obj = patch.place(fzero_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('fzero_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["float","float",""],patching_rect:[80,80,42,22],text:"fzero~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},gen:G,"gen~":{code:`import maxpylang as mp
from maxpylang.objects import gen_tilde

patch = mp.MaxPatch()
obj = patch.place(gen_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('gen_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[50,14,28,22],text:"in 1"}},{box:{id:"obj-2",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[305,14,28,22],text:"in 2"}},{box:{id:"obj-3",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[176,149,29.5,22],text:"+"}},{box:{id:"obj-4",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[176,418,35,22],text:"out 1"}}],classnamespace:"dsp.gen",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[{patchline:{destination:["obj-3",0],source:["obj-1",0]}},{patchline:{destination:["obj-3",1],source:["obj-2",0]}},{patchline:{destination:["obj-4",0],source:["obj-3",0]}}],objectsnaponopen:1,openinpresentation:0,rect:[0,0,600,450],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0},patching_rect:[80,80,36,22],text:"gen~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},gestalt:H,getattr:I,"gizmo~":{code:`import maxpylang as mp
from maxpylang.objects import gizmo_tilde

patch = mp.MaxPatch()
obj = patch.place(gizmo_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('gizmo_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,48,22],text:"gizmo~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},grab:J,"gridmeter~":{code:`import maxpylang as mp
from maxpylang.objects import gridmeter_tilde

patch = mp.MaxPatch()
obj = patch.place(gridmeter_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('gridmeter_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"gridmeter~",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,74,58],text:"gridmeter~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},gswitch2:K,hi:L,"hilbert~":{code:`import maxpylang as mp
from maxpylang.objects import hilbert_tilde

patch = mp.MaxPatch()
obj = patch.place(hilbert_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('hilbert_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,48,22],text:"hilbert~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},hint:O,hover:R,if:{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('if $i1 > 0 then bang')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('if_')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,18,22],text:"if $i1 > 0 then bang"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"ifft~":{code:`import maxpylang as mp
from maxpylang.objects import ifft_tilde

patch = mp.MaxPatch()
obj = patch.place(ifft_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('ifft_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:3,outlettype:["signal","signal","signal"],patching_rect:[80,80,28,22],text:"ifft~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},imovie:U,in:{code:`import maxpylang as mp
from maxpylang.objects import in_

patch = mp.MaxPatch()
obj = patch.place(in_(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('in_')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,18,22],saved_object_attributes:{attr_comment:""},text:"in 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"index~":{code:`import maxpylang as mp
from maxpylang.objects import index_tilde

patch = mp.MaxPatch()
obj = patch.place(index_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('index_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,44,22],text:"index~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"info~":{code:`import maxpylang as mp
from maxpylang.objects import info_tilde

patch = mp.MaxPatch()
obj = patch.place(info_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('info_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:10,outlettype:["float","list","float","float","float","float","float","","int",""],patching_rect:[80,80,35,22],text:"info~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},inlet:W,"in~":{code:`import maxpylang as mp
from maxpylang.objects import in_tilde

patch = mp.MaxPatch()
obj = patch.place(in_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('in_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,25,22],saved_object_attributes:{attr_comment:""},text:"in~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"ioscbank~":{code:`import maxpylang as mp
from maxpylang.objects import ioscbank_tilde

patch = mp.MaxPatch()
obj = patch.place(ioscbank_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('ioscbank_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,63,22],text:"ioscbank~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},itable:Y,"jit.alphablend":{code:`import maxpylang as mp
from maxpylang.objects import jit_alphablend

patch = mp.MaxPatch()
obj = patch.place(jit_alphablend)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_alphablend')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,79,22],text:"jit.alphablend"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.altern":{code:`import maxpylang as mp
from maxpylang.objects import jit_altern

patch = mp.MaxPatch()
obj = patch.place(jit_altern)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_altern')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,51,22],text:"jit.altern"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.ameba":{code:`import maxpylang as mp
from maxpylang.objects import jit_ameba

patch = mp.MaxPatch()
obj = patch.place(jit_ameba)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_ameba')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,57,22],text:"jit.ameba"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.anim.drive":{code:`import maxpylang as mp
from maxpylang.objects import jit_anim_drive

patch = mp.MaxPatch()
obj = patch.place(jit_anim_drive)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_anim_drive')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,76,22],text:"jit.anim.drive"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.anim.node":{code:`import maxpylang as mp
from maxpylang.objects import jit_anim_node

patch = mp.MaxPatch()
obj = patch.place(jit_anim_node)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_anim_node')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,77,22],text:"jit.anim.node"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.anim.path":{code:`import maxpylang as mp
from maxpylang.objects import jit_anim_path

patch = mp.MaxPatch()
obj = patch.place(jit_anim_path)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_anim_path')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,73,22],text:"jit.anim.path"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.argb2ayuv":{code:`import maxpylang as mp
from maxpylang.objects import jit_argb2ayuv

patch = mp.MaxPatch()
obj = patch.place(jit_argb2ayuv)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_argb2ayuv')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,77,22],text:"jit.argb2ayuv"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.argb2grgb":{code:`import maxpylang as mp
from maxpylang.objects import jit_argb2grgb

patch = mp.MaxPatch()
obj = patch.place(jit_argb2grgb)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_argb2grgb')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,75,22],text:"jit.argb2grgb"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.argb2uyvy":{code:`import maxpylang as mp
from maxpylang.objects import jit_argb2uyvy

patch = mp.MaxPatch()
obj = patch.place(jit_argb2uyvy)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_argb2uyvy')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,76,22],text:"jit.argb2uyvy"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.avc":{code:`import maxpylang as mp
from maxpylang.objects import jit_avc

patch = mp.MaxPatch()
obj = patch.place(jit_avc)[0]
# it has no inlets or outlets: it works on its own
patch.save('jit_avc')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:0,patching_rect:[80,80,39,22],text:"jit.avc"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.avg4":{code:`import maxpylang as mp
from maxpylang.objects import jit_avg4

patch = mp.MaxPatch()
obj = patch.place(jit_avg4)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_avg4')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,47,22],text:"jit.avg4"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.axis2quat":{code:`import maxpylang as mp
from maxpylang.objects import jit_axis2quat

patch = mp.MaxPatch()
obj = patch.place(jit_axis2quat)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_axis2quat')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list",""],patching_rect:[80,80,72,22],text:"jit.axis2quat"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.ayuv2argb":{code:`import maxpylang as mp
from maxpylang.objects import jit_ayuv2argb

patch = mp.MaxPatch()
obj = patch.place(jit_ayuv2argb)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_ayuv2argb')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,77,22],text:"jit.ayuv2argb"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.ayuv2luma":{code:`import maxpylang as mp
from maxpylang.objects import jit_ayuv2luma

patch = mp.MaxPatch()
obj = patch.place(jit_ayuv2luma)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_ayuv2luma')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,79,22],text:"jit.ayuv2luma"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.ayuv2uyvy":{code:`import maxpylang as mp
from maxpylang.objects import jit_ayuv2uyvy

patch = mp.MaxPatch()
obj = patch.place(jit_ayuv2uyvy)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_ayuv2uyvy')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,77,22],text:"jit.ayuv2uyvy"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.bfg":{code:`import maxpylang as mp
from maxpylang.objects import jit_bfg

patch = mp.MaxPatch()
obj = patch.place(jit_bfg)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_bfg')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,37,22],text:"jit.bfg"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.brass":{code:`import maxpylang as mp
from maxpylang.objects import jit_brass

patch = mp.MaxPatch()
obj = patch.place(jit_brass)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_brass')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,50,22],text:"jit.brass"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.bsort":{code:`import maxpylang as mp
from maxpylang.objects import jit_bsort

patch = mp.MaxPatch()
obj = patch.place(jit_bsort)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_bsort')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,47,22],text:"jit.bsort"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.buffer~":{code:`import maxpylang as mp
from maxpylang.objects import jit_buffer_tilde

patch = mp.MaxPatch()
obj = patch.place(jit_buffer_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_buffer_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["jit_matrix","jit_matrix",""],patching_rect:[80,80,58,22],text:"jit.buffer~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.catch~":{code:`import maxpylang as mp
from maxpylang.objects import jit_catch_tilde

patch = mp.MaxPatch()
obj = patch.place(jit_catch_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_catch_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,56,22],text:"jit.catch~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.cellblock":{code:`import maxpylang as mp
from maxpylang.objects import jit_cellblock

patch = mp.MaxPatch()
obj = patch.place(jit_cellblock)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_cellblock')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{fontface:0,fontname:"Arial",fontsize:12,id:"obj-1",maxclass:"jit.cellblock",numinlets:2,numoutlets:4,outlettype:["list","","",""],patching_rect:[80,80,200,200],text:"jit.cellblock"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.change":{code:`import maxpylang as mp
from maxpylang.objects import jit_change

patch = mp.MaxPatch()
obj = patch.place(jit_change)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_change')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,60,22],text:"jit.change"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.charmap":{code:`import maxpylang as mp
from maxpylang.objects import jit_charmap

patch = mp.MaxPatch()
obj = patch.place(jit_charmap)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_charmap')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,67,22],text:"jit.charmap"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.chromakey":{code:`import maxpylang as mp
from maxpylang.objects import jit_chromakey

patch = mp.MaxPatch()
obj = patch.place(jit_chromakey)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_chromakey')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,79,22],text:"jit.chromakey"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.clip":{code:`import maxpylang as mp
from maxpylang.objects import jit_clip

patch = mp.MaxPatch()
obj = patch.place(jit_clip)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_clip')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,39,22],text:"jit.clip"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.coerce":{code:`import maxpylang as mp
from maxpylang.objects import jit_coerce

patch = mp.MaxPatch()
obj = patch.place(jit_coerce)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_coerce')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,57,22],text:"jit.coerce"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.colorspace":{code:`import maxpylang as mp
from maxpylang.objects import jit_colorspace

patch = mp.MaxPatch()
obj = patch.place(jit_colorspace)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_colorspace')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,79,22],text:"jit.colorspace"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.concat":{code:`import maxpylang as mp
from maxpylang.objects import jit_concat

patch = mp.MaxPatch()
obj = patch.place(jit_concat)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_concat')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,56,22],text:"jit.concat"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.convolve":{code:`import maxpylang as mp
from maxpylang.objects import jit_convolve

patch = mp.MaxPatch()
obj = patch.place(jit_convolve)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_convolve')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,68,22],text:"jit.convolve"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.conway":{code:`import maxpylang as mp
from maxpylang.objects import jit_conway

patch = mp.MaxPatch()
obj = patch.place(jit_conway)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_conway')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,61,22],text:"jit.conway"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.cycle":{code:`import maxpylang as mp
from maxpylang.objects import jit_cycle

patch = mp.MaxPatch()
obj = patch.place(jit_cycle)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_cycle')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,48,22],text:"jit.cycle"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.demultiplex":{code:`import maxpylang as mp
from maxpylang.objects import jit_demultiplex

patch = mp.MaxPatch()
obj = patch.place(jit_demultiplex)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_demultiplex')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["jit_matrix","jit_matrix",""],patching_rect:[80,80,81,22],text:"jit.demultiplex"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.desktop":{code:`import maxpylang as mp
from maxpylang.objects import jit_desktop

patch = mp.MaxPatch()
obj = patch.place(jit_desktop)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_desktop')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,63,22],text:"jit.desktop"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.dimmap":{code:`import maxpylang as mp
from maxpylang.objects import jit_dimmap

patch = mp.MaxPatch()
obj = patch.place(jit_dimmap)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_dimmap')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,63,22],text:"jit.dimmap"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.dimop":{code:`import maxpylang as mp
from maxpylang.objects import jit_dimop

patch = mp.MaxPatch()
obj = patch.place(jit_dimop)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_dimop')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,53,22],text:"jit.dimop"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.displays":{code:`import maxpylang as mp
from maxpylang.objects import jit_displays

patch = mp.MaxPatch()
obj = patch.place(jit_displays)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_displays')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,64,22],text:"jit.displays"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.eclipse":{code:`import maxpylang as mp
from maxpylang.objects import jit_eclipse

patch = mp.MaxPatch()
obj = patch.place(jit_eclipse)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_eclipse')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,58,22],text:"jit.eclipse"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.euler2quat":{code:`import maxpylang as mp
from maxpylang.objects import jit_euler2quat

patch = mp.MaxPatch()
obj = patch.place(jit_euler2quat)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_euler2quat')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list",""],patching_rect:[80,80,77,22],text:"jit.euler2quat"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.expr":{code:`import maxpylang as mp
from maxpylang.objects import jit_expr

patch = mp.MaxPatch()
obj = patch.place(jit_expr)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_expr')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,44,22],text:"jit.expr"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.fastblur":{code:`import maxpylang as mp
from maxpylang.objects import jit_fastblur

patch = mp.MaxPatch()
obj = patch.place(jit_fastblur)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_fastblur')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,60,22],text:"jit.fastblur"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.fft":{code:`import maxpylang as mp
from maxpylang.objects import jit_fft

patch = mp.MaxPatch()
obj = patch.place(jit_fft)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_fft')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,30,22],text:"jit.fft"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.fill":{code:`import maxpylang as mp
from maxpylang.objects import jit_fill

patch = mp.MaxPatch()
obj = patch.place(jit_fill)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_fill')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,32,22],text:"jit.fill"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.findbounds":{code:`import maxpylang as mp
from maxpylang.objects import jit_findbounds

patch = mp.MaxPatch()
obj = patch.place(jit_findbounds)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_findbounds')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,79,22],text:"jit.findbounds"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.fluoride":{code:`import maxpylang as mp
from maxpylang.objects import jit_fluoride

patch = mp.MaxPatch()
obj = patch.place(jit_fluoride)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_fluoride')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,60,22],text:"jit.fluoride"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.fprint":{code:`import maxpylang as mp
from maxpylang.objects import jit_fprint

patch = mp.MaxPatch()
obj = patch.place(jit_fprint)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_fprint')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,47,22],text:"jit.fprint"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.fpsgui":{code:`import maxpylang as mp
from maxpylang.objects import jit_fpsgui

patch = mp.MaxPatch()
obj = patch.place(jit_fpsgui)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_fpsgui')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{fontface:0,fontname:"Arial",fontsize:12,id:"obj-1",maxclass:"jit.fpsgui",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,80,35],text:"jit.fpsgui"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.freeframe":{code:`import maxpylang as mp
from maxpylang.objects import jit_freeframe

patch = mp.MaxPatch()
obj = patch.place(jit_freeframe)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_freeframe')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,72,22],text:"jit.freeframe"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gen":{code:`import maxpylang as mp
from maxpylang.objects import jit_gen

patch = mp.MaxPatch()
obj = patch.place(jit_gen)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gen')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[50,14,28,22],text:"in 1"}},{box:{id:"obj-2",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[305,14,28,22],text:"in 2"}},{box:{id:"obj-3",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[176,149,29.5,22],text:"+"}},{box:{id:"obj-4",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[176,418,35,22],text:"out 1"}}],classnamespace:"jit.gen",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[{patchline:{destination:["obj-3",0],source:["obj-1",0]}},{patchline:{destination:["obj-3",1],source:["obj-2",0]}},{patchline:{destination:["obj-4",0],source:["obj-3",0]}}],objectsnaponopen:1,openinpresentation:0,rect:[0,0,600,450],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0},patching_rect:[80,80,41,22],text:"jit.gen"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gencoord":{code:`import maxpylang as mp
from maxpylang.objects import jit_gencoord

patch = mp.MaxPatch()
obj = patch.place(jit_gencoord)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gencoord')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,71,22],text:"jit.gencoord"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.asyncread":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_asyncread

patch = mp.MaxPatch()
obj = patch.place(jit_gl_asyncread)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_asyncread')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,89,22],text:"jit.gl.asyncread"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.bfg":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_bfg

patch = mp.MaxPatch()
obj = patch.place(jit_gl_bfg)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_bfg')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_gl_texture",""],patching_rect:[80,80,50,22],text:"jit.gl.bfg"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.camera":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_camera

patch = mp.MaxPatch()
obj = patch.place(jit_gl_camera)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_camera')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_gl_texture",""],patching_rect:[80,80,73,22],text:"jit.gl.camera"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.cornerpin":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_cornerpin

patch = mp.MaxPatch()
obj = patch.place(jit_gl_cornerpin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_cornerpin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,83,22],text:"jit.gl.cornerpin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.cubemap":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_cubemap

patch = mp.MaxPatch()
obj = patch.place(jit_gl_cubemap)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_cubemap')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:6,numoutlets:2,outlettype:["jit_gl_texture",""],patching_rect:[80,80,83,22],text:"jit.gl.cubemap"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.graph":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_graph

patch = mp.MaxPatch()
obj = patch.place(jit_gl_graph)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_graph')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,64,22],text:"jit.gl.graph"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.gridshape":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_gridshape

patch = mp.MaxPatch()
obj = patch.place(jit_gl_gridshape)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_gridshape')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,86,22],text:"jit.gl.gridshape"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.handle":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_handle

patch = mp.MaxPatch()
obj = patch.place(jit_gl_handle)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_handle')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,69,22],text:"jit.gl.handle"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.isosurf":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_isosurf

patch = mp.MaxPatch()
obj = patch.place(jit_gl_isosurf)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_isosurf')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,69,22],text:"jit.gl.isosurf"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.light":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_light

patch = mp.MaxPatch()
obj = patch.place(jit_gl_light)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_light')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,55,22],text:"jit.gl.light"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.lua":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_lua

patch = mp.MaxPatch()
obj = patch.place(jit_gl_lua)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_lua')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,49,22],text:"jit.gl.lua"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.material":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_material

patch = mp.MaxPatch()
obj = patch.place(jit_gl_material)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_material')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:8,numoutlets:2,outlettype:["",""],patching_rect:[80,80,76,22],text:"jit.gl.material"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.mesh":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_mesh

patch = mp.MaxPatch()
obj = patch.place(jit_gl_mesh)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_mesh')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:9,numoutlets:2,outlettype:["",""],patching_rect:[80,80,63,22],text:"jit.gl.mesh"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.model":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_model

patch = mp.MaxPatch()
obj = patch.place(jit_gl_model)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_model')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,66,22],text:"jit.gl.model"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.multiple":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_multiple

patch = mp.MaxPatch()
obj = patch.place(jit_gl_multiple)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_multiple')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,75,22],text:"jit.gl.multiple"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.node":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_node

patch = mp.MaxPatch()
obj = patch.place(jit_gl_node)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_node')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["jit_gl_texture","",""],patching_rect:[80,80,60,22],text:"jit.gl.node"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.nurbs":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_nurbs

patch = mp.MaxPatch()
obj = patch.place(jit_gl_nurbs)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_nurbs')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,63,22],text:"jit.gl.nurbs"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.pass":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_pass

patch = mp.MaxPatch()
obj = patch.place(jit_gl_pass)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_pass')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["jit_gl_texture","",""],patching_rect:[80,80,59,22],text:"jit.gl.pass"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.path":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_path

patch = mp.MaxPatch()
obj = patch.place(jit_gl_path)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_path')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,57,22],text:"jit.gl.path"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.physdraw":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_physdraw

patch = mp.MaxPatch()
obj = patch.place(jit_gl_physdraw)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_physdraw')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,85,22],text:"jit.gl.physdraw"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.picker":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_picker

patch = mp.MaxPatch()
obj = patch.place(jit_gl_picker)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_picker')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,65,22],text:"jit.gl.picker"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.pix":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_pix

patch = mp.MaxPatch()
obj = patch.place(jit_gl_pix)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_pix')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_gl_texture",""],patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[50,14,28,22],text:"in 1"}},{box:{id:"obj-2",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[305,14,28,22],text:"in 2"}},{box:{id:"obj-3",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[176,149,29.5,22],text:"+"}},{box:{id:"obj-4",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[176,418,35,22],text:"out 1"}}],classnamespace:"jit.gen",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[{patchline:{destination:["obj-3",0],source:["obj-1",0]}},{patchline:{destination:["obj-3",1],source:["obj-2",0]}},{patchline:{destination:["obj-4",0],source:["obj-3",0]}}],objectsnaponopen:1,openinpresentation:0,rect:[0,0,600,450],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0},patching_rect:[80,80,49,22],text:"jit.gl.pix"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.plato":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_plato

patch = mp.MaxPatch()
obj = patch.place(jit_gl_plato)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_plato')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,59,22],text:"jit.gl.plato"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.render":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_render

patch = mp.MaxPatch()
obj = patch.place(jit_gl_render)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_render')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["bang",""],patching_rect:[80,80,68,22],text:"jit.gl.render"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.shader":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_shader

patch = mp.MaxPatch()
obj = patch.place(jit_gl_shader)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_shader')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,70,22],text:"jit.gl.shader"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.sketch":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_sketch

patch = mp.MaxPatch()
obj = patch.place(jit_gl_sketch)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_sketch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,68,22],text:"jit.gl.sketch"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.skybox":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_skybox

patch = mp.MaxPatch()
obj = patch.place(jit_gl_skybox)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_skybox')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,71,22],text:"jit.gl.skybox"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.slab":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_slab

patch = mp.MaxPatch()
obj = patch.place(jit_gl_slab)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_slab')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_gl_texture",""],patching_rect:[80,80,55,22],text:"jit.gl.slab"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.text":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_text

patch = mp.MaxPatch()
obj = patch.place(jit_gl_text)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_text')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,53,22],text:"jit.gl.text"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.text2d":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('jit.gl.text2d')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,66,22],text:"jit.gl.text2d"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.text3d":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('jit.gl.text3d')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,66,22],text:"jit.gl.text3d"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.texture":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_texture

patch = mp.MaxPatch()
obj = patch.place(jit_gl_texture)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_texture')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_gl_texture",""],patching_rect:[80,80,70,22],text:"jit.gl.texture"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.videoplane":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_videoplane

patch = mp.MaxPatch()
obj = patch.place(jit_gl_videoplane)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_videoplane')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,91,22],text:"jit.gl.videoplane"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gl.volume":{code:`import maxpylang as mp
from maxpylang.objects import jit_gl_volume

patch = mp.MaxPatch()
obj = patch.place(jit_gl_volume)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gl_volume')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,72,22],text:"jit.gl.volume"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.glop":{code:`import maxpylang as mp
from maxpylang.objects import jit_glop

patch = mp.MaxPatch()
obj = patch.place(jit_glop)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_glop')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,43,22],text:"jit.glop"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.glue":{code:`import maxpylang as mp
from maxpylang.objects import jit_glue

patch = mp.MaxPatch()
obj = patch.place(jit_glue)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_glue')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,43,22],text:"jit.glue"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.gradient":{code:`import maxpylang as mp
from maxpylang.objects import jit_gradient

patch = mp.MaxPatch()
obj = patch.place(jit_gradient)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_gradient')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,64,22],text:"jit.gradient"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.graph":{code:`import maxpylang as mp
from maxpylang.objects import jit_graph

patch = mp.MaxPatch()
obj = patch.place(jit_graph)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_graph')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,51,22],text:"jit.graph"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.grgb2argb":{code:`import maxpylang as mp
from maxpylang.objects import jit_grgb2argb

patch = mp.MaxPatch()
obj = patch.place(jit_grgb2argb)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_grgb2argb')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,75,22],text:"jit.grgb2argb"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.hatch":{code:`import maxpylang as mp
from maxpylang.objects import jit_hatch

patch = mp.MaxPatch()
obj = patch.place(jit_hatch)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_hatch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,50,22],text:"jit.hatch"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.hello":{code:`import maxpylang as mp
from maxpylang.objects import jit_hello

patch = mp.MaxPatch()
obj = patch.place(jit_hello)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_hello')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,46,22],text:"jit.hello"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.histogram":{code:`import maxpylang as mp
from maxpylang.objects import jit_histogram

patch = mp.MaxPatch()
obj = patch.place(jit_histogram)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_histogram')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,73,22],text:"jit.histogram"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.hsl2rgb":{code:`import maxpylang as mp
from maxpylang.objects import jit_hsl2rgb

patch = mp.MaxPatch()
obj = patch.place(jit_hsl2rgb)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_hsl2rgb')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,60,22],text:"jit.hsl2rgb"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.hue":{code:`import maxpylang as mp
from maxpylang.objects import jit_hue

patch = mp.MaxPatch()
obj = patch.place(jit_hue)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_hue')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,41,22],text:"jit.hue"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.iter":{code:`import maxpylang as mp
from maxpylang.objects import jit_iter

patch = mp.MaxPatch()
obj = patch.place(jit_iter)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_iter')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,37,22],text:"jit.iter"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.keyscreen":{code:`import maxpylang as mp
from maxpylang.objects import jit_keyscreen

patch = mp.MaxPatch()
obj = patch.place(jit_keyscreen)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_keyscreen')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,75,22],text:"jit.keyscreen"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.la.determinant":{code:`import maxpylang as mp
from maxpylang.objects import jit_la_determinant

patch = mp.MaxPatch()
obj = patch.place(jit_la_determinant)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_la_determinant')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,97,22],text:"jit.la.determinant"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.la.diagproduct":{code:`import maxpylang as mp
from maxpylang.objects import jit_la_diagproduct

patch = mp.MaxPatch()
obj = patch.place(jit_la_diagproduct)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_la_diagproduct')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,96,22],text:"jit.la.diagproduct"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.la.inverse":{code:`import maxpylang as mp
from maxpylang.objects import jit_la_inverse

patch = mp.MaxPatch()
obj = patch.place(jit_la_inverse)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_la_inverse')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,72,22],text:"jit.la.inverse"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.la.mult":{code:`import maxpylang as mp
from maxpylang.objects import jit_la_mult

patch = mp.MaxPatch()
obj = patch.place(jit_la_mult)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_la_mult')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,56,22],text:"jit.la.mult"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.la.trace":{code:`import maxpylang as mp
from maxpylang.objects import jit_la_trace

patch = mp.MaxPatch()
obj = patch.place(jit_la_trace)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_la_trace')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,60,22],text:"jit.la.trace"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.la.uppertri":{code:`import maxpylang as mp
from maxpylang.objects import jit_la_uppertri

patch = mp.MaxPatch()
obj = patch.place(jit_la_uppertri)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_la_uppertri')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,74,22],text:"jit.la.uppertri"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.lcd":{code:`import maxpylang as mp
from maxpylang.objects import jit_lcd

patch = mp.MaxPatch()
obj = patch.place(jit_lcd)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_lcd')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,36,22],text:"jit.lcd"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.linden":{code:`import maxpylang as mp
from maxpylang.objects import jit_linden

patch = mp.MaxPatch()
obj = patch.place(jit_linden)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_linden')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,53,22],text:"jit.linden"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.luma2ayuv":{code:`import maxpylang as mp
from maxpylang.objects import jit_luma2ayuv

patch = mp.MaxPatch()
obj = patch.place(jit_luma2ayuv)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_luma2ayuv')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,79,22],text:"jit.luma2ayuv"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.luma2uyvy":{code:`import maxpylang as mp
from maxpylang.objects import jit_luma2uyvy

patch = mp.MaxPatch()
obj = patch.place(jit_luma2uyvy)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_luma2uyvy')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,78,22],text:"jit.luma2uyvy"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.lumakey":{code:`import maxpylang as mp
from maxpylang.objects import jit_lumakey

patch = mp.MaxPatch()
obj = patch.place(jit_lumakey)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_lumakey')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,65,22],text:"jit.lumakey"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.map":{code:`import maxpylang as mp
from maxpylang.objects import jit_map

patch = mp.MaxPatch()
obj = patch.place(jit_map)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_map')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,44,22],text:"jit.map"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.matrixinfo":{code:`import maxpylang as mp
from maxpylang.objects import jit_matrixinfo

patch = mp.MaxPatch()
obj = patch.place(jit_matrixinfo)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_matrixinfo')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,73,22],text:"jit.matrixinfo"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.matrixset":{code:`import maxpylang as mp
from maxpylang.objects import jit_matrixset

patch = mp.MaxPatch()
obj = patch.place(jit_matrixset)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_matrixset')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,69,22],text:"jit.matrixset"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.mgraphics":{code:`import maxpylang as mp
from maxpylang.objects import jit_mgraphics

patch = mp.MaxPatch()
obj = patch.place(jit_mgraphics)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_mgraphics')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,76,22],text:"jit.mgraphics"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.movie":{code:`import maxpylang as mp
from maxpylang.objects import jit_movie

patch = mp.MaxPatch()
obj = patch.place(jit_movie)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_movie')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,53,22],text:"jit.movie"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.multiplex":{code:`import maxpylang as mp
from maxpylang.objects import jit_multiplex

patch = mp.MaxPatch()
obj = patch.place(jit_multiplex)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_multiplex')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,68,22],text:"jit.multiplex"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.mxform2d":{code:`import maxpylang as mp
from maxpylang.objects import jit_mxform2d

patch = mp.MaxPatch()
obj = patch.place(jit_mxform2d)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_mxform2d')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,74,22],text:"jit.mxform2d"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.net.recv":{code:`import maxpylang as mp
from maxpylang.objects import jit_net_recv

patch = mp.MaxPatch()
obj = patch.place(jit_net_recv)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_net_recv')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["jit_matrix","",""],patching_rect:[80,80,63,22],text:"jit.net.recv"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.net.send":{code:`import maxpylang as mp
from maxpylang.objects import jit_net_send

patch = mp.MaxPatch()
obj = patch.place(jit_net_send)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_net_send')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,67,22],text:"jit.net.send"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.noise":{code:`import maxpylang as mp
from maxpylang.objects import jit_noise

patch = mp.MaxPatch()
obj = patch.place(jit_noise)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_noise')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,49,22],text:"jit.noise"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.normalize":{code:`import maxpylang as mp
from maxpylang.objects import jit_normalize

patch = mp.MaxPatch()
obj = patch.place(jit_normalize)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_normalize')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,73,22],text:"jit.normalize"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.obref":{code:`import maxpylang as mp
from maxpylang.objects import jit_obref

patch = mp.MaxPatch()
obj = patch.place(jit_obref)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('jit_obref')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,48,22],text:"jit.obref"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.op":{code:`import maxpylang as mp
from maxpylang.objects import jit_op

patch = mp.MaxPatch()
obj = patch.place(jit_op)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_op')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,34,22],text:"jit.op"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.openexr":{code:`import maxpylang as mp
from maxpylang.objects import jit_openexr

patch = mp.MaxPatch()
obj = patch.place(jit_openexr)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_openexr')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,64,22],text:"jit.openexr"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.p.bounds":{code:`import maxpylang as mp
from maxpylang.objects import jit_p_bounds

patch = mp.MaxPatch()
obj = patch.place(jit_p_bounds)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_p_bounds')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,70,22],text:"jit.p.bounds"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.p.shiva":{code:`import maxpylang as mp
from maxpylang.objects import jit_p_shiva

patch = mp.MaxPatch()
obj = patch.place(jit_p_shiva)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_p_shiva')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,59,22],text:"jit.p.shiva"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.p.vishnu":{code:`import maxpylang as mp
from maxpylang.objects import jit_p_vishnu

patch = mp.MaxPatch()
obj = patch.place(jit_p_vishnu)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_p_vishnu')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,65,22],text:"jit.p.vishnu"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.pack":{code:`import maxpylang as mp
from maxpylang.objects import jit_pack

patch = mp.MaxPatch()
obj = patch.place(jit_pack)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_pack')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,46,22],text:"jit.pack"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.path":{code:`import maxpylang as mp
from maxpylang.objects import jit_path

patch = mp.MaxPatch()
obj = patch.place(jit_path)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_path')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["jit_matrix","jit_matrix","",""],patching_rect:[80,80,44,22],text:"jit.path"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.peek~":{code:`import maxpylang as mp
from maxpylang.objects import jit_peek_tilde

patch = mp.MaxPatch()
obj = patch.place(jit_peek_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_peek_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["signal",""],patching_rect:[80,80,54,22],text:"jit.peek~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.6dof":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_6dof

patch = mp.MaxPatch()
obj = patch.place(jit_phys_6dof)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_6dof')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,73,22],text:"jit.phys.6dof"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.barslide":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_barslide

patch = mp.MaxPatch()
obj = patch.place(jit_phys_barslide)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_barslide')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,91,22],text:"jit.phys.barslide"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.body":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_body

patch = mp.MaxPatch()
obj = patch.place(jit_phys_body)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_body')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,75,22],text:"jit.phys.body"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.conetwist":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_conetwist

patch = mp.MaxPatch()
obj = patch.place(jit_phys_conetwist)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_conetwist')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,99,22],text:"jit.phys.conetwist"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.ghost":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_ghost

patch = mp.MaxPatch()
obj = patch.place(jit_phys_ghost)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_ghost')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,79,22],text:"jit.phys.ghost"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.hinge":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_hinge

patch = mp.MaxPatch()
obj = patch.place(jit_phys_hinge)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_hinge')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,79,22],text:"jit.phys.hinge"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.multiple":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_multiple

patch = mp.MaxPatch()
obj = patch.place(jit_phys_multiple)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_multiple')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:3,outlettype:["jit_matrix","jit_matrix",""],patching_rect:[80,80,91,22],text:"jit.phys.multiple"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.picker":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_picker

patch = mp.MaxPatch()
obj = patch.place(jit_phys_picker)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_picker')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,81,22],text:"jit.phys.picker"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.point2point":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_point2point

patch = mp.MaxPatch()
obj = patch.place(jit_phys_point2point)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_point2point')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:15,maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,18,210],text:"jit.phys.point2point"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.phys.world":{code:`import maxpylang as mp
from maxpylang.objects import jit_phys_world

patch = mp.MaxPatch()
obj = patch.place(jit_phys_world)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_phys_world')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,78,22],text:"jit.phys.world"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.pix":{code:`import maxpylang as mp
from maxpylang.objects import jit_pix

patch = mp.MaxPatch()
obj = patch.place(jit_pix)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_pix')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[50,14,28,22],text:"in 1"}},{box:{id:"obj-2",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[305,14,28,22],text:"in 2"}},{box:{id:"obj-3",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[176,149,29.5,22],text:"+"}},{box:{id:"obj-4",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[176,418,35,22],text:"out 1"}}],classnamespace:"jit.gen",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[{patchline:{destination:["obj-3",0],source:["obj-1",0]}},{patchline:{destination:["obj-3",1],source:["obj-2",0]}},{patchline:{destination:["obj-4",0],source:["obj-3",0]}}],objectsnaponopen:1,openinpresentation:0,rect:[0,0,600,450],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0},patching_rect:[80,80,36,22],text:"jit.pix"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.planeop":{code:`import maxpylang as mp
from maxpylang.objects import jit_planeop

patch = mp.MaxPatch()
obj = patch.place(jit_planeop)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_planeop')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,63,22],text:"jit.planeop"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.playlist":{code:`import maxpylang as mp
from maxpylang.objects import jit_playlist

patch = mp.MaxPatch()
obj = patch.place(jit_playlist)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_playlist')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{data:{clips:[]},drawto:"",id:"obj-1",loop:0,maxclass:"jit.playlist",numinlets:1,numoutlets:3,outlettype:["jit_matrix","","dictionary"],output_texture:0,parameter_enable:0,patching_rect:[80,80,150,92],text:"jit.playlist"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.plot":{code:`import maxpylang as mp
from maxpylang.objects import jit_plot

patch = mp.MaxPatch()
obj = patch.place(jit_plot)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_plot')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,40,22],text:"jit.plot"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.plume":{code:`import maxpylang as mp
from maxpylang.objects import jit_plume

patch = mp.MaxPatch()
obj = patch.place(jit_plume)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_plume')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,53,22],text:"jit.plume"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.plur":{code:`import maxpylang as mp
from maxpylang.objects import jit_plur

patch = mp.MaxPatch()
obj = patch.place(jit_plur)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_plur')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,41,22],text:"jit.plur"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.poke~":{code:`import maxpylang as mp
from maxpylang.objects import jit_poke_tilde

patch = mp.MaxPatch()
obj = patch.place(jit_poke_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_poke_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:[""],patching_rect:[80,80,54,22],text:"jit.poke~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.print":{code:`import maxpylang as mp
from maxpylang.objects import jit_print

patch = mp.MaxPatch()
obj = patch.place(jit_print)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_print')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,44,22],text:"jit.print"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.proxy":{code:`import maxpylang as mp
from maxpylang.objects import jit_proxy

patch = mp.MaxPatch()
obj = patch.place(jit_proxy)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_proxy')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,50,22],text:"jit.proxy"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.pworld":{code:`import maxpylang as mp
from maxpylang.objects import jit_pworld

patch = mp.MaxPatch()
obj = patch.place(jit_pworld)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_pworld')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{enable:1,fps:30,id:"obj-1",maxclass:"jit.pworld",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,80,60],sync:1,text:"jit.pworld"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.qball":{code:`import maxpylang as mp
from maxpylang.objects import jit_qball

patch = mp.MaxPatch()
obj = patch.place(jit_qball)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_qball')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,46,22],text:"jit.qball"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.qfaker":{code:`import maxpylang as mp
from maxpylang.objects import jit_qfaker

patch = mp.MaxPatch()
obj = patch.place(jit_qfaker)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_qfaker')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,54,22],text:"jit.qfaker"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.qt.grab":{code:`import maxpylang as mp
from maxpylang.objects import jit_qt_grab

patch = mp.MaxPatch()
obj = patch.place(jit_qt_grab)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_qt_grab')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,58,22],text:"jit.qt.grab"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.qt.movie":{code:`import maxpylang as mp
from maxpylang.objects import jit_qt_movie

patch = mp.MaxPatch()
obj = patch.place(jit_qt_movie)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_qt_movie')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,66,22],text:"jit.qt.movie"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.qt.record":{code:`import maxpylang as mp
from maxpylang.objects import jit_qt_record

patch = mp.MaxPatch()
obj = patch.place(jit_qt_record)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_qt_record')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,68,22],text:"jit.qt.record"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.quat":{code:`import maxpylang as mp
from maxpylang.objects import jit_quat

patch = mp.MaxPatch()
obj = patch.place(jit_quat)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_quat')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["list",""],patching_rect:[80,80,44,22],text:"jit.quat"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.quat2axis":{code:`import maxpylang as mp
from maxpylang.objects import jit_quat2axis

patch = mp.MaxPatch()
obj = patch.place(jit_quat2axis)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_quat2axis')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list",""],patching_rect:[80,80,72,22],text:"jit.quat2axis"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.quat2euler":{code:`import maxpylang as mp
from maxpylang.objects import jit_quat2euler

patch = mp.MaxPatch()
obj = patch.place(jit_quat2euler)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_quat2euler')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["list",""],patching_rect:[80,80,77,22],text:"jit.quat2euler"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.record":{code:`import maxpylang as mp
from maxpylang.objects import jit_record

patch = mp.MaxPatch()
obj = patch.place(jit_record)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_record')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,55,22],text:"jit.record"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.release~":{code:`import maxpylang as mp
from maxpylang.objects import jit_release_tilde

patch = mp.MaxPatch()
obj = patch.place(jit_release_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_release_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal",""],patching_rect:[80,80,67,22],text:"jit.release~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.repos":{code:`import maxpylang as mp
from maxpylang.objects import jit_repos

patch = mp.MaxPatch()
obj = patch.place(jit_repos)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_repos')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,51,22],text:"jit.repos"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.resamp":{code:`import maxpylang as mp
from maxpylang.objects import jit_resamp

patch = mp.MaxPatch()
obj = patch.place(jit_resamp)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_resamp')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,61,22],text:"jit.resamp"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.reverse":{code:`import maxpylang as mp
from maxpylang.objects import jit_reverse

patch = mp.MaxPatch()
obj = patch.place(jit_reverse)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_reverse')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,61,22],text:"jit.reverse"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.rgb2hsl":{code:`import maxpylang as mp
from maxpylang.objects import jit_rgb2hsl

patch = mp.MaxPatch()
obj = patch.place(jit_rgb2hsl)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_rgb2hsl')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,60,22],text:"jit.rgb2hsl"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.rgb2luma":{code:`import maxpylang as mp
from maxpylang.objects import jit_rgb2luma

patch = mp.MaxPatch()
obj = patch.place(jit_rgb2luma)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_rgb2luma')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,71,22],text:"jit.rgb2luma"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.robcross":{code:`import maxpylang as mp
from maxpylang.objects import jit_robcross

patch = mp.MaxPatch()
obj = patch.place(jit_robcross)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_robcross')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,67,22],text:"jit.robcross"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.rota":{code:`import maxpylang as mp
from maxpylang.objects import jit_rota

patch = mp.MaxPatch()
obj = patch.place(jit_rota)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_rota')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,41,22],text:"jit.rota"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.roy":{code:`import maxpylang as mp
from maxpylang.objects import jit_roy

patch = mp.MaxPatch()
obj = patch.place(jit_roy)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_roy')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,37,22],text:"jit.roy"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.rubix":{code:`import maxpylang as mp
from maxpylang.objects import jit_rubix

patch = mp.MaxPatch()
obj = patch.place(jit_rubix)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_rubix')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,47,22],text:"jit.rubix"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.scanoffset":{code:`import maxpylang as mp
from maxpylang.objects import jit_scanoffset

patch = mp.MaxPatch()
obj = patch.place(jit_scanoffset)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_scanoffset')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,75,22],text:"jit.scanoffset"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.scanslide":{code:`import maxpylang as mp
from maxpylang.objects import jit_scanslide

patch = mp.MaxPatch()
obj = patch.place(jit_scanslide)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_scanslide')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,71,22],text:"jit.scanslide"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.scanwrap":{code:`import maxpylang as mp
from maxpylang.objects import jit_scanwrap

patch = mp.MaxPatch()
obj = patch.place(jit_scanwrap)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_scanwrap')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,72,22],text:"jit.scanwrap"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.scissors":{code:`import maxpylang as mp
from maxpylang.objects import jit_scissors

patch = mp.MaxPatch()
obj = patch.place(jit_scissors)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_scissors')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,64,22],text:"jit.scissors"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.scope":{code:`import maxpylang as mp
from maxpylang.objects import jit_scope

patch = mp.MaxPatch()
obj = patch.place(jit_scope)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_scope')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"jit.scope",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,80,60],text:"jit.scope"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.shade":{code:`import maxpylang as mp
from maxpylang.objects import jit_shade

patch = mp.MaxPatch()
obj = patch.place(jit_shade)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_shade')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,53,22],text:"jit.shade"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.slide":{code:`import maxpylang as mp
from maxpylang.objects import jit_slide

patch = mp.MaxPatch()
obj = patch.place(jit_slide)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_slide')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,45,22],text:"jit.slide"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.sobel":{code:`import maxpylang as mp
from maxpylang.objects import jit_sobel

patch = mp.MaxPatch()
obj = patch.place(jit_sobel)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_sobel')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,49,22],text:"jit.sobel"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.spill":{code:`import maxpylang as mp
from maxpylang.objects import jit_spill

patch = mp.MaxPatch()
obj = patch.place(jit_spill)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_spill')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,41,22],text:"jit.spill"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.split":{code:`import maxpylang as mp
from maxpylang.objects import jit_split

patch = mp.MaxPatch()
obj = patch.place(jit_split)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_split')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["jit_matrix","jit_matrix",""],patching_rect:[80,80,42,22],text:"jit.split"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.sprinkle":{code:`import maxpylang as mp
from maxpylang.objects import jit_sprinkle

patch = mp.MaxPatch()
obj = patch.place(jit_sprinkle)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_sprinkle')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,62,22],text:"jit.sprinkle"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.str.fromsymbol":{code:`import maxpylang as mp
from maxpylang.objects import jit_str_fromsymbol

patch = mp.MaxPatch()
obj = patch.place(jit_str_fromsymbol)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_str_fromsymbol')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,99,22],text:"jit.str.fromsymbol"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.str.op":{code:`import maxpylang as mp
from maxpylang.objects import jit_str_op

patch = mp.MaxPatch()
obj = patch.place(jit_str_op)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_str_op')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,50,22],text:"jit.str.op"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.str.regexp":{code:`import maxpylang as mp
from maxpylang.objects import jit_str_regexp

patch = mp.MaxPatch()
obj = patch.place(jit_str_regexp)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_str_regexp')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:5,outlettype:["jit_matrix","jit_matrix","jit_matrix","jit_matrix",""],patching_rect:[80,80,73,22],text:"jit.str.regexp"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.str.tosymbol":{code:`import maxpylang as mp
from maxpylang.objects import jit_str_tosymbol

patch = mp.MaxPatch()
obj = patch.place(jit_str_tosymbol)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_str_tosymbol')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,85,22],text:"jit.str.tosymbol"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.streak":{code:`import maxpylang as mp
from maxpylang.objects import jit_streak

patch = mp.MaxPatch()
obj = patch.place(jit_streak)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_streak')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,53,22],text:"jit.streak"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.submatrix":{code:`import maxpylang as mp
from maxpylang.objects import jit_submatrix

patch = mp.MaxPatch()
obj = patch.place(jit_submatrix)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_submatrix')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,73,22],text:"jit.submatrix"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.textfile":{code:`import maxpylang as mp
from maxpylang.objects import jit_textfile

patch = mp.MaxPatch()
obj = patch.place(jit_textfile)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_textfile')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["jit_matrix","jit_matrix",""],patching_rect:[80,80,55,22],text:"jit.textfile"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.thin":{code:`import maxpylang as mp
from maxpylang.objects import jit_thin

patch = mp.MaxPatch()
obj = patch.place(jit_thin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_thin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,40,22],text:"jit.thin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.tiffany":{code:`import maxpylang as mp
from maxpylang.objects import jit_tiffany

patch = mp.MaxPatch()
obj = patch.place(jit_tiffany)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_tiffany')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,52,22],text:"jit.tiffany"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.traffic":{code:`import maxpylang as mp
from maxpylang.objects import jit_traffic

patch = mp.MaxPatch()
obj = patch.place(jit_traffic)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_traffic')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,50,22],text:"jit.traffic"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.transpose":{code:`import maxpylang as mp
from maxpylang.objects import jit_transpose

patch = mp.MaxPatch()
obj = patch.place(jit_transpose)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_transpose')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,73,22],text:"jit.transpose"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.turtle":{code:`import maxpylang as mp
from maxpylang.objects import jit_turtle

patch = mp.MaxPatch()
obj = patch.place(jit_turtle)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_turtle')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["",""],patching_rect:[80,80,47,22],text:"jit.turtle"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.uldl":{code:`import maxpylang as mp
from maxpylang.objects import jit_uldl

patch = mp.MaxPatch()
obj = patch.place(jit_uldl)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_uldl')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,39,22],text:"jit.uldl"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.unpack":{code:`import maxpylang as mp
from maxpylang.objects import jit_unpack

patch = mp.MaxPatch()
obj = patch.place(jit_unpack)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_unpack')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:5,outlettype:["jit_matrix","jit_matrix","jit_matrix","jit_matrix",""],patching_rect:[80,80,59,22],text:"jit.unpack"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.uyvy2argb":{code:`import maxpylang as mp
from maxpylang.objects import jit_uyvy2argb

patch = mp.MaxPatch()
obj = patch.place(jit_uyvy2argb)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_uyvy2argb')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,76,22],text:"jit.uyvy2argb"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.uyvy2ayuv":{code:`import maxpylang as mp
from maxpylang.objects import jit_uyvy2ayuv

patch = mp.MaxPatch()
obj = patch.place(jit_uyvy2ayuv)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_uyvy2ayuv')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,77,22],text:"jit.uyvy2ayuv"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.uyvy2luma":{code:`import maxpylang as mp
from maxpylang.objects import jit_uyvy2luma

patch = mp.MaxPatch()
obj = patch.place(jit_uyvy2luma)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_uyvy2luma')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,78,22],text:"jit.uyvy2luma"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.vcr":{code:`import maxpylang as mp
from maxpylang.objects import jit_vcr

patch = mp.MaxPatch()
obj = patch.place(jit_vcr)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_vcr')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,36,22],text:"jit.vcr"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.wake":{code:`import maxpylang as mp
from maxpylang.objects import jit_wake

patch = mp.MaxPatch()
obj = patch.place(jit_wake)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_wake')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,49,22],text:"jit.wake"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.world":{code:`import maxpylang as mp
from maxpylang.objects import jit_world

patch = mp.MaxPatch()
obj = patch.place(jit_world)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_world')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["jit_matrix","bang",""],patching_rect:[80,80,49,22],text:"jit.world"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"jit.xfade":{code:`import maxpylang as mp
from maxpylang.objects import jit_xfade

patch = mp.MaxPatch()
obj = patch.place(jit_xfade)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('jit_xfade')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["jit_matrix",""],patching_rect:[80,80,50,22],text:"jit.xfade"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},js:Z,jstrigger:ee,jsui:te,jweb:ne,"kink~":{code:`import maxpylang as mp
from maxpylang.objects import kink_tilde

patch = mp.MaxPatch()
obj = patch.place(kink_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('kink_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,37,22],text:"kink~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},lcd:oe,"levelmeter~":{code:`import maxpylang as mp
from maxpylang.objects import levelmeter_tilde

patch = mp.MaxPatch()
obj = patch.place(levelmeter_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('levelmeter_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",markers:[-60,-48,-36,-24,-12,-6,0,6],markersused:8,maxclass:"levelmeter~",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,128,64],text:"levelmeter~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},linedrive:ae,"live.arrows":{code:`import maxpylang as mp
from maxpylang.objects import live_arrows

patch = mp.MaxPatch()
obj = patch.place(live_arrows)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_arrows')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.arrows",numinlets:1,numoutlets:1,outlettype:[""],parameter_enable:0,patching_rect:[80,80,32,30],text:"live.arrows"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.banks":{code:`import maxpylang as mp
from maxpylang.objects import live_banks

patch = mp.MaxPatch()
obj = patch.place(live_banks)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_banks')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,66,22],text:"live.banks"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.button":{code:`import maxpylang as mp
from maxpylang.objects import live_button

patch = mp.MaxPatch()
obj = patch.place(live_button)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_button')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.button",numinlets:1,numoutlets:1,outlettype:[""],parameter_enable:1,patching_rect:[80,80,15,15],text:"live.button"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.colors":{code:`import maxpylang as mp
from maxpylang.objects import live_colors

patch = mp.MaxPatch()
obj = patch.place(live_colors)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_colors')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","bang"],patching_rect:[80,80,62,22],text:"live.colors"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.comment":{code:`import maxpylang as mp
from maxpylang.objects import live_comment

patch = mp.MaxPatch()
obj = patch.place(live_comment)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('live_comment')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.comment",numinlets:1,numoutlets:0,patching_rect:[80,80,62,20],text:"live.comment"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.drop":{code:`import maxpylang as mp
from maxpylang.objects import live_drop

patch = mp.MaxPatch()
obj = patch.place(live_drop)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_drop')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.drop",numinlets:1,numoutlets:2,outlettype:["",""],parameter_enable:1,patching_rect:[80,80,143,102],text:"live.drop"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.grid":{code:`import maxpylang as mp
from maxpylang.objects import live_grid

patch = mp.MaxPatch()
obj = patch.place(live_grid)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_grid')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.grid",numinlets:2,numoutlets:6,outlettype:["","","","","",""],parameter_enable:1,patching_rect:[80,80,177,42],text:"live.grid"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.line":{code:`import maxpylang as mp
from maxpylang.objects import live_line

patch = mp.MaxPatch()
obj = patch.place(live_line)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('live_line')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.line",numinlets:1,numoutlets:0,patching_rect:[80,80,5,100],text:"live.line"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.map":{code:`import maxpylang as mp
from maxpylang.objects import live_map

patch = mp.MaxPatch()
obj = patch.place(live_map)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_map')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:5,outlettype:["","","","int",""],patching_rect:[80,80,93,22],text:"live.map"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.menu":{code:`import maxpylang as mp
from maxpylang.objects import live_menu

patch = mp.MaxPatch()
obj = patch.place(live_menu)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_menu')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.menu",numinlets:1,numoutlets:3,outlettype:["","","float"],parameter_enable:1,patching_rect:[80,80,52,15],text:"live.menu"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.meter~":{code:`import maxpylang as mp
from maxpylang.objects import live_meter_tilde

patch = mp.MaxPatch()
obj = patch.place(live_meter_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_meter_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.meter~",numinlets:1,numoutlets:2,outlettype:["float","int"],patching_rect:[80,80,5,100],text:"live.meter~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.miditool.in":{code:`import maxpylang as mp
from maxpylang.objects import live_miditool_in

patch = mp.MaxPatch()
obj = patch.place(live_miditool_in)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_miditool_in')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,90,23],text:"live.miditool.in"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.miditool.out":{code:`import maxpylang as mp
from maxpylang.objects import live_miditool_out

patch = mp.MaxPatch()
obj = patch.place(live_miditool_out)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('live_miditool_out')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,98,23],text:"live.miditool.out"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.modulate~":{code:`import maxpylang as mp
from maxpylang.objects import live_modulate_tilde

patch = mp.MaxPatch()
obj = patch.place(live_modulate_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_modulate_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,93,23],text:"live.modulate~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.numbox":{code:`import maxpylang as mp
from maxpylang.objects import live_numbox

patch = mp.MaxPatch()
obj = patch.place(live_numbox)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_numbox')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.numbox",numinlets:1,numoutlets:2,outlettype:["","float"],parameter_enable:1,patching_rect:[80,80,70,15],text:"live.numbox"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.object":{code:`import maxpylang as mp
from maxpylang.objects import live_object

patch = mp.MaxPatch()
obj = patch.place(live_object)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_object')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,59,18],text:"live.object"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.observer":{code:`import maxpylang as mp
from maxpylang.objects import live_observer

patch = mp.MaxPatch()
obj = patch.place(live_observer)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_observer')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,72,18],text:"live.observer"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.param~":{code:`import maxpylang as mp
from maxpylang.objects import live_param_tilde

patch = mp.MaxPatch()
obj = patch.place(live_param_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_param_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,50,22],text:"live.param~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.path":{code:`import maxpylang as mp
from maxpylang.objects import live_path

patch = mp.MaxPatch()
obj = patch.place(live_path)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_path')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,51,18],text:"live.path"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.push":{code:`import maxpylang as mp
from maxpylang.objects import live_push

patch = mp.MaxPatch()
obj = patch.place(live_push)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('live_push')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,50,22],text:"live.push"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.remote~":{code:`import maxpylang as mp
from maxpylang.objects import live_remote_tilde

patch = mp.MaxPatch()
obj = patch.place(live_remote_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_remote_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,67,18],text:"live.remote~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.routing":{code:`import maxpylang as mp
from maxpylang.objects import live_routing

patch = mp.MaxPatch()
obj = patch.place(live_routing)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_routing')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:5,outlettype:["","","","",""],patching_rect:[80,80,225.66666666666674,20],text:"live.routing"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.slider":{code:`import maxpylang as mp
from maxpylang.objects import live_slider

patch = mp.MaxPatch()
obj = patch.place(live_slider)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_slider')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.slider",numinlets:1,numoutlets:2,outlettype:["","float"],parameter_enable:1,patching_rect:[80,80,39,95],text:"live.slider"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.step":{code:`import maxpylang as mp
from maxpylang.objects import live_step

patch = mp.MaxPatch()
obj = patch.place(live_step)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_step')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.step",numinlets:1,numoutlets:5,outlettype:["","","","",""],parameter_enable:1,patching_rect:[80,80,450,171],text:"live.step"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.tab":{code:`import maxpylang as mp
from maxpylang.objects import live_tab

patch = mp.MaxPatch()
obj = patch.place(live_tab)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_tab')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.tab",numinlets:1,numoutlets:3,outlettype:["","","float"],parameter_enable:1,patching_rect:[80,80,32,96],text:"live.tab"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.text":{code:`import maxpylang as mp
from maxpylang.objects import live_text

patch = mp.MaxPatch()
obj = patch.place(live_text)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_text')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.text",numinlets:1,numoutlets:2,outlettype:["",""],parameter_enable:1,patching_rect:[80,80,40,20],text:"live.text"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.thisdevice":{code:`import maxpylang as mp
from maxpylang.objects import live_thisdevice

patch = mp.MaxPatch()
obj = patch.place(live_thisdevice)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_thisdevice')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["bang","int","int"],patching_rect:[80,80,83,22],text:"live.thisdevice"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"live.toggle":{code:`import maxpylang as mp
from maxpylang.objects import live_toggle

patch = mp.MaxPatch()
obj = patch.place(live_toggle)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('live_toggle')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"live.toggle",numinlets:1,numoutlets:1,outlettype:[""],parameter_enable:1,patching_rect:[80,80,15,15],text:"live.toggle"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"log~":{code:`import maxpylang as mp
from maxpylang.objects import log_tilde

patch = mp.MaxPatch()
obj = patch.place(log_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('log_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,32,22],text:"log~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"lookup~":{code:`import maxpylang as mp
from maxpylang.objects import lookup_tilde

patch = mp.MaxPatch()
obj = patch.place(lookup_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('lookup_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,51,22],text:"lookup~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},mappings:ie,matrix:se,"maximum~":{code:`import maxpylang as mp
from maxpylang.objects import maximum_tilde

patch = mp.MaxPatch()
obj = patch.place(maximum_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('maximum_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,68,22],text:"maximum~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},maxurl:le,"mc.!=~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.!=~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,45,22],text:"mc.!=~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.%~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.%~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,46,22],text:"mc.%~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.+=~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.+=~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,49,22],text:"mc.+=~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.-~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.-~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,39,22],text:"mc.-~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.2d.wave~":{code:`import maxpylang as mp
from maxpylang.objects import mc_2d_wave_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_2d_wave_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_2d_wave_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,80,22],text:"mc.2d.wave~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.<=~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.<=~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,49,22],text:"mc.<=~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.<~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.<~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,42,22],text:"mc.<~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.==~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.==~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,49,22],text:"mc.==~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.>=~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.>=~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,49,22],text:"mc.>=~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.>~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.>~')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('patch')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,42,22],text:"mc.>~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.acosh~":{code:`import maxpylang as mp
from maxpylang.objects import mc_acosh_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_acosh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_acosh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,67,22],text:"mc.acosh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.acos~":{code:`import maxpylang as mp
from maxpylang.objects import mc_acos_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_acos_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_acos_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,60,22],text:"mc.acos~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.adc~":{code:`import maxpylang as mp
from maxpylang.objects import mc_adc_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_adc_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_adc_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,54,22],text:"mc.adc~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.amxd~":{code:`import maxpylang as mp
from maxpylang.objects import mc_amxd_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_amxd_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_amxd_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{bgmode:0,border:0,clickthrough:0,data:{autosave:1},enablehscroll:0,enablevscroll:0,id:"obj-1",lockeddragscroll:0,lockedsize:0,maxclass:"newobj",numinlets:3,numoutlets:5,offset:[0,0],outlettype:["multichannelsignal","multichannelsignal","","",""],patching_rect:[80,80,64,22],saved_object_attributes:{parameter_enable:1,patchername:"",patchername_fallback:"/Volumes/<none>/"},text:"mc.amxd~",varname:"amxd~[1]",viewvisibility:0}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.apply~":{code:`import maxpylang as mp
from maxpylang.objects import mc_apply_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_apply_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_apply_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,64,22],text:"mc.apply~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.asinh~":{code:`import maxpylang as mp
from maxpylang.objects import mc_asinh_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_asinh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_asinh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,64,22],text:"mc.asinh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.asin~":{code:`import maxpylang as mp
from maxpylang.objects import mc_asin_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_asin_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_asin_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,57,22],text:"mc.asin~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.assign":{code:`import maxpylang as mp
from maxpylang.objects import mc_assign

patch = mp.MaxPatch()
obj = patch.place(mc_assign)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_assign')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,63,22],text:"mc.assign"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.atanh~":{code:`import maxpylang as mp
from maxpylang.objects import mc_atanh_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_atanh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_atanh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,65,22],text:"mc.atanh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.atan~":{code:`import maxpylang as mp
from maxpylang.objects import mc_atan_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_atan_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_atan_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,58,22],text:"mc.atan~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.atodb~":{code:`import maxpylang as mp
from maxpylang.objects import mc_atodb_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_atodb_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_atodb_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,65,22],text:"mc.atodb~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.average~":{code:`import maxpylang as mp
from maxpylang.objects import mc_average_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_average_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_average_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,78,22],text:"mc.average~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.bands~":{code:`import maxpylang as mp
from maxpylang.objects import mc_bands_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_bands_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_bands_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:5,numoutlets:3,outlettype:["multichannelsignal","","float"],patching_rect:[80,80,68,22],text:"mc.bands~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.bitand~":{code:`import maxpylang as mp
from maxpylang.objects import mc_bitand_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_bitand_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_bitand_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,68,22],text:"mc.bitand~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.bitnot~":{code:`import maxpylang as mp
from maxpylang.objects import mc_bitnot_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_bitnot_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_bitnot_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,64,22],text:"mc.bitnot~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.bitor~":{code:`import maxpylang as mp
from maxpylang.objects import mc_bitor_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_bitor_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_bitor_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,58,22],text:"mc.bitor~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.bitsafe~":{code:`import maxpylang as mp
from maxpylang.objects import mc_bitsafe_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_bitsafe_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_bitsafe_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,70,22],text:"mc.bitsafe~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.bitxor~":{code:`import maxpylang as mp
from maxpylang.objects import mc_bitxor_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_bitxor_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_bitxor_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,64,22],text:"mc.bitxor~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.buffir~":{code:`import maxpylang as mp
from maxpylang.objects import mc_buffir_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_buffir_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_buffir_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,61,22],text:"mc.buffir~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.cartopol~":{code:`import maxpylang as mp
from maxpylang.objects import mc_cartopol_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_cartopol_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_cartopol_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,78,22],text:"mc.cartopol~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.cascade~":{code:`import maxpylang as mp
from maxpylang.objects import mc_cascade_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_cascade_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_cascade_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,80,22],text:"mc.cascade~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.cell":{code:`import maxpylang as mp
from maxpylang.objects import mc_cell

patch = mp.MaxPatch()
obj = patch.place(mc_cell)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_cell')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["setvalue"],patching_rect:[80,80,46,22],text:"mc.cell"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.change~":{code:`import maxpylang as mp
from maxpylang.objects import mc_change_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_change_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_change_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,74,22],text:"mc.change~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.channelcount~":{code:`import maxpylang as mp
from maxpylang.objects import mc_channelcount_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_channelcount_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_channelcount_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:14,maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["int","signal"],patching_rect:[80,80,18,196],text:"mc.channelcount~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.chord~":{code:`import maxpylang as mp
from maxpylang.objects import mc_chord_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_chord_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_chord_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["multichannelsignal","multichannelsignal","list","int"],patching_rect:[80,80,65,22],text:"mc.chord~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.click~":{code:`import maxpylang as mp
from maxpylang.objects import mc_click_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_click_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_click_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,58,22],text:"mc.click~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.combine~":{code:`import maxpylang as mp
from maxpylang.objects import mc_combine_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_combine_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_combine_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,80,22],text:"mc.combine~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.cosh~":{code:`import maxpylang as mp
from maxpylang.objects import mc_cosh_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_cosh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_cosh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,60,22],text:"mc.cosh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.cosx~":{code:`import maxpylang as mp
from maxpylang.objects import mc_cosx_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_cosx_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_cosx_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,60,22],text:"mc.cosx~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.cos~":{code:`import maxpylang as mp
from maxpylang.objects import mc_cos_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_cos_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_cos_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,54,22],text:"mc.cos~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.count~":{code:`import maxpylang as mp
from maxpylang.objects import mc_count_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_count_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_count_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,64,22],text:"mc.count~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.dac~":{code:`import maxpylang as mp
from maxpylang.objects import mc_dac_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_dac_tilde)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('mc_dac_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,54,22],text:"mc.dac~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.dbtoa~":{code:`import maxpylang as mp
from maxpylang.objects import mc_dbtoa_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_dbtoa_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_dbtoa_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,65,22],text:"mc.dbtoa~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.deinterleave~":{code:`import maxpylang as mp
from maxpylang.objects import mc_deinterleave_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_deinterleave_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_deinterleave_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:13,maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,18,183],text:"mc.deinterleave~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.delta~":{code:`import maxpylang as mp
from maxpylang.objects import mc_delta_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_delta_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_delta_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,61,22],text:"mc.delta~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.downsamp~":{code:`import maxpylang as mp
from maxpylang.objects import mc_downsamp_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_downsamp_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_downsamp_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,93,22],text:"mc.downsamp~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.dup~":{code:`import maxpylang as mp
from maxpylang.objects import mc_dup_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_dup_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_dup_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,55,22],text:"mc.dup~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.evolve~":{code:`import maxpylang as mp
from maxpylang.objects import mc_evolve_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_evolve_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_evolve_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["multichannelsignal","float","list"],patching_rect:[80,80,70,22],text:"mc.evolve~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.ezadc~":{code:`import maxpylang as mp
from maxpylang.objects import mc_ezadc_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_ezadc_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_ezadc_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"mc.ezadc~",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,45,45],text:"mc.ezadc~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.fffb~":{code:`import maxpylang as mp
from maxpylang.objects import mc_fffb_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_fffb_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_fffb_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,51,22],text:"mc.fffb~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.fft~":{code:`import maxpylang as mp
from maxpylang.objects import mc_fft_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_fft_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_fft_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:3,outlettype:["multichannelsignal","multichannelsignal","multichannelsignal"],patching_rect:[80,80,45,22],text:"mc.fft~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.filtercoeff~":{code:`import maxpylang as mp
from maxpylang.objects import mc_filtercoeff_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_filtercoeff_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_filtercoeff_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:5,outlettype:["multichannelsignal","multichannelsignal","multichannelsignal","multichannelsignal","multichannelsignal"],patching_rect:[80,80,83,22],text:"mc.filtercoeff~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.frameaccum~":{code:`import maxpylang as mp
from maxpylang.objects import mc_frameaccum_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_frameaccum_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_frameaccum_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:12,maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,18,169],text:"mc.frameaccum~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.frameaverage~":{code:`import maxpylang as mp
from maxpylang.objects import mc_frameaverage_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_frameaverage_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_frameaverage_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:14,maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,18,196],text:"mc.frameaverage~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.framedelta~":{code:`import maxpylang as mp
from maxpylang.objects import mc_framedelta_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_framedelta_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_framedelta_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,92,22],text:"mc.framedelta~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.framesmooth~":{code:`import maxpylang as mp
from maxpylang.objects import mc_framesmooth_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_framesmooth_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_framesmooth_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:13,maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,18,183],text:"mc.framesmooth~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.freqshift~":{code:`import maxpylang as mp
from maxpylang.objects import mc_freqshift_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_freqshift_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_freqshift_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,78,22],text:"mc.freqshift~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.ftom~":{code:`import maxpylang as mp
from maxpylang.objects import mc_ftom_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_ftom_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_ftom_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,58,22],text:"mc.ftom~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.function":{code:`import maxpylang as mp
from maxpylang.objects import mc_function

patch = mp.MaxPatch()
obj = patch.place(mc_function)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_function')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{data:[{}],id:"obj-1",maxclass:"mc.function",numinlets:1,numoutlets:5,outlettype:["float","","","bang","int"],parameter_enable:0,patching_rect:[80,80,200,118],text:"mc.function"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.fzero~":{code:`import maxpylang as mp
from maxpylang.objects import mc_fzero_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_fzero_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_fzero_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["","","",""],patching_rect:[80,80,62,22],text:"mc.fzero~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.gen":{code:`import maxpylang as mp
from maxpylang.objects import mc_gen

patch = mp.MaxPatch()
obj = patch.place(mc_gen)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_gen')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{data:{patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[50,14,28,22],text:"in 1"}},{box:{id:"obj-2",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[305,14,28,22],text:"in 2"}},{box:{id:"obj-3",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[176,149,29.5,22],text:"+"}},{box:{id:"obj-4",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[176,418,35,22],text:"out 1"}}],classnamespace:"dsp.gen",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[{patchline:{destination:["obj-4",0],source:["obj-3",0]}},{patchline:{destination:["obj-3",1],source:["obj-2",0]}},{patchline:{destination:["obj-3",0],source:["obj-1",0]}}],objectsnaponopen:1,openinpresentation:0,rect:[0,0,600,450],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}},id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,48,22],text:"mc.gen",wrapper_uniquekey:"u408002906"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.generate~":{code:`import maxpylang as mp
from maxpylang.objects import mc_generate_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_generate_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_generate_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,82,22],text:"mc.generate~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.gen~":{code:`import maxpylang as mp
from maxpylang.objects import mc_gen_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_gen_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_gen_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{data:{patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[50,14,28,22],text:"in 1"}},{box:{id:"obj-2",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[305,14,28,22],text:"in 2"}},{box:{id:"obj-3",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[176,149,29.5,22],text:"+"}},{box:{id:"obj-4",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[176,418,35,22],text:"out 1"}}],classnamespace:"dsp.gen",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[{patchline:{destination:["obj-4",0],source:["obj-3",0]}},{patchline:{destination:["obj-3",1],source:["obj-2",0]}},{patchline:{destination:["obj-3",0],source:["obj-1",0]}}],objectsnaponopen:1,openinpresentation:0,rect:[0,0,600,450],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}},id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,55,22],text:"mc.gen~",wrapper_uniquekey:"u590002919"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.getattr":{code:`import maxpylang as mp
from maxpylang.objects import mc_getattr

patch = mp.MaxPatch()
obj = patch.place(mc_getattr)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_getattr')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["","","",""],patching_rect:[80,80,62,22],text:"mc.getattr"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.gradient~":{code:`import maxpylang as mp
from maxpylang.objects import mc_gradient_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_gradient_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_gradient_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["multichannelsignal","float","list"],patching_rect:[80,80,78,22],text:"mc.gradient~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.groove~":{code:`import maxpylang as mp
from maxpylang.objects import mc_groove_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_groove_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_groove_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,72,22],text:"mc.groove~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.hilbert~":{code:`import maxpylang as mp
from maxpylang.objects import mc_hilbert_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_hilbert_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_hilbert_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,68,22],text:"mc.hilbert~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.ifft~":{code:`import maxpylang as mp
from maxpylang.objects import mc_ifft_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_ifft_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_ifft_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:3,outlettype:["multichannelsignal","multichannelsignal","multichannelsignal"],patching_rect:[80,80,47,22],text:"mc.ifft~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.index~":{code:`import maxpylang as mp
from maxpylang.objects import mc_index_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_index_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_index_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,64,22],text:"mc.index~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.interleave~":{code:`import maxpylang as mp
from maxpylang.objects import mc_interleave_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_interleave_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_interleave_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,87,22],text:"mc.interleave~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.in~":{code:`import maxpylang as mp
from maxpylang.objects import mc_in_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_in_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_in_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,44,22],saved_object_attributes:{attr_comment:""},text:"mc.in~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.jit.peek~":{code:`import maxpylang as mp
from maxpylang.objects import mc_jit_peek_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_jit_peek_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_jit_peek_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:3,outlettype:["multichannelsignal","",""],patching_rect:[80,80,73,22],text:"mc.jit.peek~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.kink~":{code:`import maxpylang as mp
from maxpylang.objects import mc_kink_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_kink_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_kink_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,56,22],text:"mc.kink~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.line":{code:`import maxpylang as mp
from maxpylang.objects import mc_line

patch = mp.MaxPatch()
obj = patch.place(mc_line)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_line')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,47,22],text:"mc.line"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.list~":{code:`import maxpylang as mp

patch = mp.MaxPatch()
obj = patch.place('mc.list~ 1 2 3')[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_list_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,50,22],text:"mc.list~ 1 2 3"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.live.gain~":{code:`import maxpylang as mp
from maxpylang.objects import mc_live_gain_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_live_gain_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_live_gain_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"mc.live.gain~",numinlets:1,numoutlets:4,outlettype:["multichannelsignal","","float","list"],parameter_enable:1,patching_rect:[80,80,136,47],text:"mc.live.gain~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.log~":{code:`import maxpylang as mp
from maxpylang.objects import mc_log_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_log_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_log_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,51,22],text:"mc.log~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.lookup~":{code:`import maxpylang as mp
from maxpylang.objects import mc_lookup_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_lookup_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_lookup_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:[""],patching_rect:[80,80,70,22],text:"mc.lookup~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.makelist":{code:`import maxpylang as mp
from maxpylang.objects import mc_makelist

patch = mp.MaxPatch()
obj = patch.place(mc_makelist)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_makelist')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:[""],patching_rect:[80,80,72,22],text:"mc.makelist"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.maximum~":{code:`import maxpylang as mp
from maxpylang.objects import mc_maximum_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_maximum_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_maximum_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,87,22],text:"mc.maximum~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.midiplayer~":{code:`import maxpylang as mp
from maxpylang.objects import mc_midiplayer_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_midiplayer_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_midiplayer_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["signal","midievent"],patching_rect:[80,80,90,22],text:"mc.midiplayer~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.minimum~":{code:`import maxpylang as mp
from maxpylang.objects import mc_minimum_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_minimum_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_minimum_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,84,22],text:"mc.minimum~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.minmax~":{code:`import maxpylang as mp
from maxpylang.objects import mc_minmax_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_minmax_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_minmax_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:5,outlettype:["multichannelsignal","multichannelsignal","","",""],patching_rect:[80,80,77,22],text:"mc.minmax~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.mixdown~":{code:`import maxpylang as mp
from maxpylang.objects import mc_mixdown_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_mixdown_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_mixdown_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,82,22],text:"mc.mixdown~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.mstosamps~":{code:`import maxpylang as mp
from maxpylang.objects import mc_mstosamps_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_mstosamps_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_mstosamps_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["multichannelsignal","",""],patching_rect:[80,80,96,22],text:"mc.mstosamps~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.mtof~":{code:`import maxpylang as mp
from maxpylang.objects import mc_mtof_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_mtof_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_mtof_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,58,22],text:"mc.mtof~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.normalize~":{code:`import maxpylang as mp
from maxpylang.objects import mc_normalize_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_normalize_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_normalize_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,87,22],text:"mc.normalize~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.noteallocator~":{code:`import maxpylang as mp
from maxpylang.objects import mc_noteallocator_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_noteallocator_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_noteallocator_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:14,maxclass:"newobj",numinlets:1,numoutlets:6,outlettype:["list","list","int","int","","int"],patching_rect:[80,80,18,196],text:"mc.noteallocator~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.omx.4band~":{code:`import maxpylang as mp
from maxpylang.objects import mc_omx_4band_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_omx_4band_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_omx_4band_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:5,outlettype:["multichannelsignal","multichannelsignal","","",""],patching_rect:[80,80,94,22],text:"mc.omx.4band~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.omx.5band~":{code:`import maxpylang as mp
from maxpylang.objects import mc_omx_5band_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_omx_5band_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_omx_5band_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:5,outlettype:["multichannelsignal","multichannelsignal","","",""],patching_rect:[80,80,94,22],text:"mc.omx.5band~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.omx.comp~":{code:`import maxpylang as mp
from maxpylang.objects import mc_omx_comp_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_omx_comp_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_omx_comp_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:5,outlettype:["multichannelsignal","multichannelsignal","","",""],patching_rect:[80,80,90,22],text:"mc.omx.comp~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.omx.peaklim~":{code:`import maxpylang as mp
from maxpylang.objects import mc_omx_peaklim_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_omx_peaklim_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_omx_peaklim_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:12,maxclass:"newobj",numinlets:2,numoutlets:5,outlettype:["multichannelsignal","multichannelsignal","","",""],patching_rect:[80,80,18,169],text:"mc.omx.peaklim~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.op~":{code:`import maxpylang as mp
from maxpylang.objects import mc_op_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_op_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_op_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,48,22],text:"mc.op~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.out~":{code:`import maxpylang as mp
from maxpylang.objects import mc_out_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_out_tilde(1))[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('mc_out_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,52,22],saved_object_attributes:{attr_comment:""},text:"mc.out~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.pack~":{code:`import maxpylang as mp
from maxpylang.objects import mc_pack_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_pack_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_pack_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,60,22],text:"mc.pack~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.pattern~":{code:`import maxpylang as mp
from maxpylang.objects import mc_pattern_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_pattern_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_pattern_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["multichannelsignal","multichannelsignal","dictionary"],patching_rect:[80,80,72,22],text:"mc.pattern~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.peek~":{code:`import maxpylang as mp
from maxpylang.objects import mc_peek_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_peek_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_peek_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:[""],patching_rect:[80,80,61,22],text:"mc.peek~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.pfft~":{code:`import maxpylang as mp
from maxpylang.objects import mc_pfft_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_pfft_tilde('myname'))[0]
# it has no inlets or outlets: it works on its own
patch.save('mc_pfft_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:0,patching_rect:[80,80,51,22],text:"mc.pfft~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.phasegroove~":{code:`import maxpylang as mp
from maxpylang.objects import mc_phasegroove_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_phasegroove_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_phasegroove_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:14,maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,18,196],text:"mc.phasegroove~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.phaseshift~":{code:`import maxpylang as mp
from maxpylang.objects import mc_phaseshift_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_phaseshift_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_phaseshift_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,90,22],text:"mc.phaseshift~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.phasewrap~":{code:`import maxpylang as mp
from maxpylang.objects import mc_phasewrap_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_phasewrap_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_phasewrap_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,94,22],text:"mc.phasewrap~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.pitchshift~":{code:`import maxpylang as mp
from maxpylang.objects import mc_pitchshift_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_pitchshift_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_pitchshift_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:3,outlettype:["multichannelsignal","",""],patching_rect:[80,80,82,22],text:"mc.pitchshift~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.playlist~":{code:`import maxpylang as mp
from maxpylang.objects import mc_playlist_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_playlist_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_playlist_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{basictuning:0,data:{clips:[]},followglobaltempo:0,formantcorrection:0,id:"obj-1",maxclass:"mc.playlist~",mode:0,numinlets:1,numoutlets:4,originallength:[0],originaltempo:0,outlettype:["multichannelsignal","signal","","dictionary"],parameter_enable:0,patching_rect:[80,80,150,92],pitchcorrection:0,quality:0,text:"mc.playlist~",timestretch:[0]}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.play~":{code:`import maxpylang as mp
from maxpylang.objects import mc_play_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_play_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_play_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["multichannelsignal","",""],patching_rect:[80,80,57,22],text:"mc.play~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.poltocar~":{code:`import maxpylang as mp
from maxpylang.objects import mc_poltocar_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_poltocar_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_poltocar_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,78,22],text:"mc.poltocar~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.poly~":{code:`import maxpylang as mp
from maxpylang.objects import mc_poly_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_poly_tilde('myname'))[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('mc_poly_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,57,22],text:"mc.poly~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.pong~":{code:`import maxpylang as mp
from maxpylang.objects import mc_pong_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_pong_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_pong_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,62,22],text:"mc.pong~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.pow~":{code:`import maxpylang as mp
from maxpylang.objects import mc_pow_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_pow_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_pow_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,57,22],text:"mc.pow~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.ramp~":{code:`import maxpylang as mp
from maxpylang.objects import mc_ramp_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_ramp_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_ramp_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:3,outlettype:["multichannelsignal","",""],patching_rect:[80,80,62,22],text:"mc.ramp~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.rand~":{code:`import maxpylang as mp
from maxpylang.objects import mc_rand_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_rand_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_rand_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,59,22],text:"mc.rand~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.range~":{code:`import maxpylang as mp
from maxpylang.objects import mc_range_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_range_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_range_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,66,22],text:"mc.range~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.rate~":{code:`import maxpylang as mp
from maxpylang.objects import mc_rate_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_rate_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_rate_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,56,22],text:"mc.rate~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.record~":{code:`import maxpylang as mp
from maxpylang.objects import mc_record_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_record_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_record_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,69,22],text:"mc.record~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.resize~":{code:`import maxpylang as mp
from maxpylang.objects import mc_resize_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_resize_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_resize_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,67,22],text:"mc.resize~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.retune~":{code:`import maxpylang as mp
from maxpylang.objects import mc_retune_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_retune_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_retune_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:6,outlettype:["multichannelsignal","multichannelsignal","multichannelsignal","multichannelsignal","",""],patching_rect:[80,80,69,22],saved_object_attributes:{notebase:0,notelist:[100,200,300,400,500,600,700,800,900,1e3,1100],pitchdetection:0,retune:1,use_16bit:[0]},text:"mc.retune~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.sah~":{code:`import maxpylang as mp
from maxpylang.objects import mc_sah_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_sah_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_sah_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,54,22],text:"mc.sah~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.sampstoms~":{code:`import maxpylang as mp
from maxpylang.objects import mc_sampstoms_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_sampstoms_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_sampstoms_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["multichannelsignal","",""],patching_rect:[80,80,96,22],text:"mc.sampstoms~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.scale~":{code:`import maxpylang as mp
from maxpylang.objects import mc_scale_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_scale_tilde(1.0, 1.0, 1.0, 1.0))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_scale_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:6,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,63,22],text:"mc.scale~ 1.0 1.0 1.0 1.0"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.separate~":{code:`import maxpylang as mp
from maxpylang.objects import mc_separate_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_separate_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_separate_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,82,22],text:"mc.separate~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.seq~":{code:`import maxpylang as mp
from maxpylang.objects import mc_seq_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_seq_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_seq_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["","","",""],patching_rect:[80,80,54,22],text:"mc.seq~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.sfplay~":{code:`import maxpylang as mp
from maxpylang.objects import mc_sfplay_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_sfplay_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_sfplay_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["multichannelsignal","bang"],patching_rect:[80,80,66,22],text:"mc.sfplay~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.sfrecord~":{code:`import maxpylang as mp
from maxpylang.objects import mc_sfrecord_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_sfrecord_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_sfrecord_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,78,22],text:"mc.sfrecord~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.shape~":{code:`import maxpylang as mp
from maxpylang.objects import mc_shape_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_shape_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_shape_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,68,22],text:"mc.shape~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.sinh~":{code:`import maxpylang as mp
from maxpylang.objects import mc_sinh_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_sinh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_sinh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,57,22],text:"mc.sinh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.sinx~":{code:`import maxpylang as mp
from maxpylang.objects import mc_sinx_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_sinx_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_sinx_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,56,22],text:"mc.sinx~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.slide~":{code:`import maxpylang as mp
from maxpylang.objects import mc_slide_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_slide_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_slide_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,60,22],text:"mc.slide~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.snowfall~":{code:`import maxpylang as mp
from maxpylang.objects import mc_snowfall_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_snowfall_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_snowfall_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,78,22],text:"mc.snowfall~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.snowphasor~":{code:`import maxpylang as mp
from maxpylang.objects import mc_snowphasor_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_snowphasor_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_snowphasor_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:13,maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,18,183],text:"mc.snowphasor~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.spike~":{code:`import maxpylang as mp
from maxpylang.objects import mc_spike_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_spike_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_spike_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,63,22],text:"mc.spike~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.stash~":{code:`import maxpylang as mp
from maxpylang.objects import mc_stash_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_stash_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_stash_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,64,22],text:"mc.stash~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.stereo~":{code:`import maxpylang as mp
from maxpylang.objects import mc_stereo_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_stereo_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_stereo_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,68,22],text:"mc.stereo~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.stutter~":{code:`import maxpylang as mp
from maxpylang.objects import mc_stutter_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_stutter_tilde(1, 1, 1, 1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_stutter_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,68,22],text:"mc.stutter~ 1 1 1 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.subdiv~":{code:`import maxpylang as mp
from maxpylang.objects import mc_subdiv_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_subdiv_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_subdiv_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["multichannelsignal","multichannelsignal","",""],patching_rect:[80,80,70,22],text:"mc.subdiv~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.swing~":{code:`import maxpylang as mp
from maxpylang.objects import mc_swing_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_swing_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_swing_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["multichannelsignal","multichannelsignal","",""],patching_rect:[80,80,66,22],text:"mc.swing~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.sync~":{code:`import maxpylang as mp
from maxpylang.objects import mc_sync_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_sync_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_sync_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:4,outlettype:["multichannelsignal","","",""],patching_rect:[80,80,60,22],text:"mc.sync~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.table~":{code:`import maxpylang as mp
from maxpylang.objects import mc_table_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_table_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_table_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,61,22],saved_object_attributes:{embed:0,name:"",parameter_enable:0,parameter_mappable:0,range:128,size:128},text:"mc.table~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.tanh~":{code:`import maxpylang as mp
from maxpylang.objects import mc_tanh_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_tanh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_tanh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,58,22],text:"mc.tanh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.tanx~":{code:`import maxpylang as mp
from maxpylang.objects import mc_tanx_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_tanx_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_tanx_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,58,22],text:"mc.tanx~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.target":{code:`import maxpylang as mp
from maxpylang.objects import mc_target

patch = mp.MaxPatch()
obj = patch.place(mc_target)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_target')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["setvalue","int"],patching_rect:[80,80,59,22],text:"mc.target"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.targetlist":{code:`import maxpylang as mp
from maxpylang.objects import mc_targetlist

patch = mp.MaxPatch()
obj = patch.place(mc_targetlist)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_targetlist')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["setvalue","int"],patching_rect:[80,80,73,22],text:"mc.targetlist"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.transpose~":{code:`import maxpylang as mp
from maxpylang.objects import mc_transpose_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_transpose_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_transpose_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,88,22],text:"mc.transpose~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.triangle~":{code:`import maxpylang as mp
from maxpylang.objects import mc_triangle_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_triangle_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_triangle_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,74,22],text:"mc.triangle~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.trunc~":{code:`import maxpylang as mp
from maxpylang.objects import mc_trunc_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_trunc_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_trunc_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,62,22],text:"mc.trunc~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.twist~":{code:`import maxpylang as mp
from maxpylang.objects import mc_twist_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_twist_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_twist_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,59,22],text:"mc.twist~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.unpack~":{code:`import maxpylang as mp
from maxpylang.objects import mc_unpack_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_unpack_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_unpack_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,74,22],text:"mc.unpack~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.updown~":{code:`import maxpylang as mp
from maxpylang.objects import mc_updown_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_updown_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_updown_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,77,22],text:"mc.updown~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.vectral~":{code:`import maxpylang as mp
from maxpylang.objects import mc_vectral_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_vectral_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_vectral_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,70,22],text:"mc.vectral~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.voiceallocator~":{code:`import maxpylang as mp
from maxpylang.objects import mc_voiceallocator_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_voiceallocator_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_voiceallocator_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",linecount:14,maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","int"],patching_rect:[80,80,18,196],text:"mc.voiceallocator~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.vst~":{code:`import maxpylang as mp
from maxpylang.objects import mc_vst_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_vst_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_vst_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{bgmode:0,border:0,clickthrough:0,data:{autosave:1},enablehscroll:0,enablevscroll:0,id:"obj-1",lockeddragscroll:0,lockedsize:0,maxclass:"newobj",numinlets:2,numoutlets:9,offset:[0,0],outlettype:["multichannelsignal","multichannelsignal","","","","","","",""],patching_rect:[80,80,50,22],saved_object_attributes:{parameter_enable:1,parameter_mappable:0},text:"mc.vst~",viewvisibility:0}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.wave~":{code:`import maxpylang as mp
from maxpylang.objects import mc_wave_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_wave_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_wave_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,63,22],text:"mc.wave~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.what~":{code:`import maxpylang as mp
from maxpylang.objects import mc_what_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_what_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_what_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["multichannelsignal","",""],patching_rect:[80,80,60,22],text:"mc.what~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.where~":{code:`import maxpylang as mp
from maxpylang.objects import mc_where_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_where_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_where_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,68,22],text:"mc.where~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.zerox~":{code:`import maxpylang as mp
from maxpylang.objects import mc_zerox_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_zerox_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_zerox_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["multichannelsignal","multichannelsignal"],patching_rect:[80,80,64,22],text:"mc.zerox~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mc.zigzag~":{code:`import maxpylang as mp
from maxpylang.objects import mc_zigzag_tilde

patch = mp.MaxPatch()
obj = patch.place(mc_zigzag_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mc_zigzag_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:5,outlettype:["multichannelsignal","multichannelsignal","","",""],patching_rect:[80,80,70,22],text:"mc.zigzag~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.2d.wave~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_2d_wave_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_2d_wave_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_2d_wave_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,86,22],text:"mcs.2d.wave~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.amxd~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_amxd_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_amxd_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_amxd_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{autosave:1,bgmode:1,border:0,clickthrough:0,enablehscroll:0,enablevscroll:0,id:"obj-1",lockeddragscroll:0,lockedsize:0,maxclass:"newobj",numinlets:2,numoutlets:3,offset:[0,0],outlettype:["multichannelsignal","",""],patching_rect:[80,80,70,22],saved_attribute_attributes:{valueof:{parameter_invisible:1,parameter_longname:"amxd~[2]",parameter_shortname:"amxd~[2]",parameter_type:3}},saved_object_attributes:{parameter_enable:1,patchername:"",patchername_fallback:"/Volumes/<none>/"},text:"mcs.amxd~",varname:"amxd~[2]",viewvisibility:0}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.fffb~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_fffb_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_fffb_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_fffb_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,57,22],text:"mcs.fffb~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.gate~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_gate_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_gate_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_gate_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,64,22],text:"mcs.gate~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.gen~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_gen_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_gen_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_gen_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patcher:{appversion:{architecture:"x64",major:8,minor:3,modernui:1,revision:1},assistshowspatchername:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[50,14,28,22],text:"in 1"}},{box:{id:"obj-2",maxclass:"newobj",numinlets:0,numoutlets:1,outlettype:[""],patching_rect:[305,14,28,22],text:"in 2"}},{box:{id:"obj-3",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[176,149,29.5,22],text:"+"}},{box:{id:"obj-4",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[176,418,35,22],text:"out 1"}}],classnamespace:"dsp.gen",default_fontface:0,default_fontname:"Arial",default_fontsize:12,description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[{patchline:{destination:["obj-3",0],source:["obj-1",0]}},{patchline:{destination:["obj-3",1],source:["obj-2",0]}},{patchline:{destination:["obj-4",0],source:["obj-3",0]}}],objectsnaponopen:1,openinpresentation:0,rect:[0,0,600,450],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0},patching_rect:[80,80,61,22],text:"mcs.gen~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.groove~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_groove_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_groove_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_groove_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:2,outlettype:["multichannelsignal","signal"],patching_rect:[80,80,78,22],text:"mcs.groove~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.limi~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_limi_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_limi_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_limi_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,59,22],text:"mcs.limi~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.matrix~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_matrix_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_matrix_tilde(1, 1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_matrix_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["multichannelsignal",""],patching_rect:[80,80,74,22],text:"mcs.matrix~ 1 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.play~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_play_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_play_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_play_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["multichannelsignal","bang"],patching_rect:[80,80,63,22],text:"mcs.play~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.poly~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_poly_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_poly_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_poly_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,63,22],text:"mcs.poly~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.selector~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_selector_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_selector_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_selector_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,83,22],text:"mcs.selector~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.sig~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_sig_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_sig_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_sig_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,56,22],text:"mcs.sig~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.tapout~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_tapout_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_tapout_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_tapout_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,74,22],text:"mcs.tapout~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.vst~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_vst_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_vst_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_vst_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{autosave:1,bgmode:0,border:0,clickthrough:0,enablehscroll:0,enablevscroll:0,id:"obj-1",lockeddragscroll:0,lockedsize:0,maxclass:"newobj",numinlets:1,numoutlets:7,offset:[0,0],outlettype:["multichannelsignal","","list","int","","",""],patching_rect:[80,80,56,22],save:["#N","mcs.vst~","loaduniqueid",0,";"],saved_attribute_attributes:{valueof:{parameter_invisible:1,parameter_longname:"mcs.vst~",parameter_shortname:"mcs.vst~",parameter_type:3}},saved_object_attributes:{parameter_enable:1,parameter_mappable:0},text:"mcs.vst~",varname:"mcs.vst~",viewvisibility:0}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mcs.wave~":{code:`import maxpylang as mp
from maxpylang.objects import mcs_wave_tilde

patch = mp.MaxPatch()
obj = patch.place(mcs_wave_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mcs_wave_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["multichannelsignal"],patching_rect:[80,80,69,22],text:"mcs.wave~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},menubar:pe,midiflush:ce,midiin:re,midiinfo:be,midiout:de,midiselect:me,"minimum~":{code:`import maxpylang as mp
from maxpylang.objects import minimum_tilde

patch = mp.MaxPatch()
obj = patch.place(minimum_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('minimum_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,64,22],text:"minimum~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"minmax~":{code:`import maxpylang as mp
from maxpylang.objects import minmax_tilde

patch = mp.MaxPatch()
obj = patch.place(minmax_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('minmax_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:4,outlettype:["signal","signal","float","float"],patching_rect:[80,80,58,22],text:"minmax~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},modifiers:he,mousefilter:ue,mousestate:_e,movie:ge,mpeconfig:fe,mpeformat:ve,mpeparse:xe,"mstosamps~":{code:`import maxpylang as mp
from maxpylang.objects import mstosamps_tilde

patch = mp.MaxPatch()
obj = patch.place(mstosamps_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mstosamps_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","float"],patching_rect:[80,80,77,22],text:"mstosamps~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"mtof~":{code:`import maxpylang as mp
from maxpylang.objects import mtof_tilde

patch = mp.MaxPatch()
obj = patch.place(mtof_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mtof_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,39,22],text:"mtof~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},mtr:je,multirange:ye,"mute~":{code:`import maxpylang as mp
from maxpylang.objects import mute_tilde

patch = mp.MaxPatch()
obj = patch.place(mute_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('mute_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,42,22],text:"mute~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},mxj:we,"mxj~":{code:`import maxpylang as mp
from maxpylang.objects import mxj_tilde

patch = mp.MaxPatch()
obj = patch.place(mxj_tilde('myname'))[0]
# it has no inlets or outlets: it works on its own
patch.save('mxj_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:0,patching_rect:[80,80,34,22],text:"mxj~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},next:ze,nodes:ke,"normalize~":{code:`import maxpylang as mp
from maxpylang.objects import normalize_tilde

patch = mp.MaxPatch()
obj = patch.place(normalize_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('normalize_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,68,22],text:"normalize~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},noteout:Ae,nrpnin:Me,nrpnout:Pe,numkey:qe,"omx.4band~":{code:`import maxpylang as mp
from maxpylang.objects import omx_4band_tilde

patch = mp.MaxPatch()
obj = patch.place(omx_4band_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('omx_4band_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:4,outlettype:["signal","signal","list","list"],patching_rect:[80,80,75,22],text:"omx.4band~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"omx.5band~":{code:`import maxpylang as mp
from maxpylang.objects import omx_5band_tilde

patch = mp.MaxPatch()
obj = patch.place(omx_5band_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('omx_5band_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:4,outlettype:["signal","signal","list","list"],patching_rect:[80,80,75,22],text:"omx.5band~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"omx.comp~":{code:`import maxpylang as mp
from maxpylang.objects import omx_comp_tilde

patch = mp.MaxPatch()
obj = patch.place(omx_comp_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('omx_comp_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:4,outlettype:["signal","signal","list","list"],patching_rect:[80,80,71,22],text:"omx.comp~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"omx.peaklim~":{code:`import maxpylang as mp
from maxpylang.objects import omx_peaklim_tilde

patch = mp.MaxPatch()
obj = patch.place(omx_peaklim_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('omx_peaklim_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:4,outlettype:["signal","signal","list","list"],patching_rect:[80,80,83,22],text:"omx.peaklim~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},onecopy:Xe,opendialog:Ne,"oscbank~":{code:`import maxpylang as mp
from maxpylang.objects import oscbank_tilde

patch = mp.MaxPatch()
obj = patch.place(oscbank_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('oscbank_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,60,22],text:"oscbank~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},out:Ve,outlet:$e,"out~":{code:`import maxpylang as mp
from maxpylang.objects import out_tilde

patch = mp.MaxPatch()
obj = patch.place(out_tilde(1))[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('out_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,32,22],saved_object_attributes:{attr_comment:""},text:"out~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"pass~":{code:`import maxpylang as mp
from maxpylang.objects import pass_tilde

patch = mp.MaxPatch()
obj = patch.place(pass_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pass_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,41,22],text:"pass~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},past:Te,patcher:Ce,patcherargs:De,pattr:Qe,pattrforward:Se,pattrhub:Be,pattrmarker:Ee,pattrstorage:Fe,pcontrol:Ge,"peek~":{code:`import maxpylang as mp
from maxpylang.objects import peek_tilde

patch = mp.MaxPatch()
obj = patch.place(peek_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('peek_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["float"],patching_rect:[80,80,42,22],text:"peek~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"pfft~":{code:`import maxpylang as mp
from maxpylang.objects import pfft_tilde

patch = mp.MaxPatch()
obj = patch.place(pfft_tilde('myname'))[0]
# it has no inlets or outlets: it works on its own
patch.save('pfft_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:0,numoutlets:0,patching_rect:[80,80,32,22],text:"pfft~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},pgmout:He,"phasegroove~":{code:`import maxpylang as mp
from maxpylang.objects import phasegroove_tilde

patch = mp.MaxPatch()
obj = patch.place(phasegroove_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('phasegroove_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,85,22],text:"phasegroove~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"phaseshift~":{code:`import maxpylang as mp
from maxpylang.objects import phaseshift_tilde

patch = mp.MaxPatch()
obj = patch.place(phaseshift_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('phaseshift_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,70,22],text:"phaseshift~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"phasewrap~":{code:`import maxpylang as mp
from maxpylang.objects import phasewrap_tilde

patch = mp.MaxPatch()
obj = patch.place(phasewrap_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('phasewrap_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,74,22],text:"phasewrap~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},pictctrl:Ie,"pitchshift~":{code:`import maxpylang as mp
from maxpylang.objects import pitchshift_tilde

patch = mp.MaxPatch()
obj = patch.place(pitchshift_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('pitchshift_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["signal",""],patching_rect:[80,80,63,22],text:"pitchshift~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},playbar:Je,"plot~":{code:`import maxpylang as mp
from maxpylang.objects import plot_tilde

patch = mp.MaxPatch()
obj = patch.place(plot_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('plot_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"plot~",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,50,50],subplots:[{color:[.4,.4,.75,1],domain_end:1,domain_labels:[],domain_markers:[],domain_start:0,domain_style:"linear",filter:"none",line_style:"origin",number_style:"none",origin_x:0,origin_y:0,point_style:"circle",range_end:1,range_labels:[],range_markers:[],range_start:0,range_style:"linear",thickness:3}],text:"plot~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"plugphasor~":{code:`import maxpylang as mp
from maxpylang.objects import plugphasor_tilde

patch = mp.MaxPatch()
obj = patch.place(plugphasor_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('plugphasor_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","list"],patching_rect:[80,80,75,22],text:"plugphasor~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"plugreceive~":{code:`import maxpylang as mp
from maxpylang.objects import plugreceive_tilde

patch = mp.MaxPatch()
obj = patch.place(plugreceive_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('plugreceive_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,77,22],text:"plugreceive~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"plugsend~":{code:`import maxpylang as mp
from maxpylang.objects import plugsend_tilde

patch = mp.MaxPatch()
obj = patch.place(plugsend_tilde('myname'))[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('plugsend_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,64,22],text:"plugsend~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"plugsync~":{code:`import maxpylang as mp
from maxpylang.objects import plugsync_tilde

patch = mp.MaxPatch()
obj = patch.place(plugsync_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('plugsync_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:9,outlettype:["int","int","int","float","list","float","float","int","int"],patching_rect:[80,80,63,22],text:"plugsync~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"poke~":{code:`import maxpylang as mp
from maxpylang.objects import poke_tilde

patch = mp.MaxPatch()
obj = patch.place(poke_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('poke_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,42,22],text:"poke~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},poltocar:Ke,"poltocar~":{code:`import maxpylang as mp
from maxpylang.objects import poltocar_tilde

patch = mp.MaxPatch()
obj = patch.place(poltocar_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('poltocar_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,58,22],text:"poltocar~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},poly:Le,"polybuffer~":{code:`import maxpylang as mp
from maxpylang.objects import polybuffer_tilde

patch = mp.MaxPatch()
obj = patch.place(polybuffer_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('polybuffer_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["","bang"],patching_rect:[80,80,68,22],text:"polybuffer~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},polyin:Oe,polymidiin:Re,polyout:Ue,"poly~":{code:`import maxpylang as mp
from maxpylang.objects import poly_tilde

patch = mp.MaxPatch()
obj = patch.place(poly_tilde('myname'))[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('poly_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:0,patching_rect:[80,80,38,22],text:"poly~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},pong:We,preset:Ye,print:Ze,prob:et,pvar:tt,qlim:nt,qlist:ot,quickthresh:at,"ramp~":{code:`import maxpylang as mp
from maxpylang.objects import ramp_tilde

patch = mp.MaxPatch()
obj = patch.place(ramp_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('ramp_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:2,outlettype:["signal","bang"],patching_rect:[80,80,43,22],text:"ramp~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"rand~":{code:`import maxpylang as mp
from maxpylang.objects import rand_tilde

patch = mp.MaxPatch()
obj = patch.place(rand_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('rand_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,40,22],text:"rand~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"rate~":{code:`import maxpylang as mp
from maxpylang.objects import rate_tilde

patch = mp.MaxPatch()
obj = patch.place(rate_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('rate_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,36,22],text:"rate~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},regexp:it,relativepath:st,"retune~":{code:`import maxpylang as mp
from maxpylang.objects import retune_tilde

patch = mp.MaxPatch()
obj = patch.place(retune_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('retune_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:5,outlettype:["signal","signal","signal","signal","list"],patching_rect:[80,80,50,22],saved_object_attributes:{notebase:0,notelist:[100,200,300,400,500,600,700,800,900,1e3,1100],pitchdetection:0,retune:1,use_16bit:[0]},text:"retune~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},rpnin:lt,rpnout:pt,rtin:ct,"sah~":{code:`import maxpylang as mp
from maxpylang.objects import sah_tilde

patch = mp.MaxPatch()
obj = patch.place(sah_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sah_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,35,22],text:"sah~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"sampstoms~":{code:`import maxpylang as mp
from maxpylang.objects import sampstoms_tilde

patch = mp.MaxPatch()
obj = patch.place(sampstoms_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sampstoms_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","float"],patching_rect:[80,80,77,22],text:"sampstoms~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},savebang:rt,savedialog:bt,"scale~":{code:`import maxpylang as mp
from maxpylang.objects import scale_tilde

patch = mp.MaxPatch()
obj = patch.place(scale_tilde(1.0, 1.0, 1.0, 1.0))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('scale_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:6,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,44,22],text:"scale~ 1.0 1.0 1.0 1.0"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"scope~":{code:`import maxpylang as mp
from maxpylang.objects import scope_tilde

patch = mp.MaxPatch()
obj = patch.place(scope_tilde)[0]
# connect it: patch.connect((other.outs[0], obj.ins[0]))
patch.save('scope_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"scope~",numinlets:2,numoutlets:0,patching_rect:[80,80,130,130],text:"scope~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},screensize:dt,seq:mt,"seq~":{code:`import maxpylang as mp
from maxpylang.objects import seq_tilde

patch = mp.MaxPatch()
obj = patch.place(seq_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('seq_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["","",""],patching_rect:[80,80,35,22],text:"seq~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},serial:ht,setclock:ut,"sfinfo~":{code:`import maxpylang as mp
from maxpylang.objects import sfinfo_tilde

patch = mp.MaxPatch()
obj = patch.place(sfinfo_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sfinfo_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:6,outlettype:["int","int","float","float","",""],patching_rect:[80,80,44,22],text:"sfinfo~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"sflist~":{code:`import maxpylang as mp
from maxpylang.objects import sflist_tilde

patch = mp.MaxPatch()
obj = patch.place(sflist_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sflist_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:[""],patching_rect:[80,80,40,22],text:"sflist~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"sfplay~":{code:`import maxpylang as mp
from maxpylang.objects import sfplay_tilde

patch = mp.MaxPatch()
obj = patch.place(sfplay_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sfplay_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["signal","bang"],patching_rect:[80,80,47,22],text:"sfplay~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"sfrecord~":{code:`import maxpylang as mp
from maxpylang.objects import sfrecord_tilde

patch = mp.MaxPatch()
obj = patch.place(sfrecord_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sfrecord_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,59,22],text:"sfrecord~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"shape~":{code:`import maxpylang as mp
from maxpylang.objects import shape_tilde

patch = mp.MaxPatch()
obj = patch.place(shape_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('shape_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,48,22],text:"shape~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"sinh~":{code:`import maxpylang as mp
from maxpylang.objects import sinh_tilde

patch = mp.MaxPatch()
obj = patch.place(sinh_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sinh_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,38,22],text:"sinh~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"sinx~":{code:`import maxpylang as mp
from maxpylang.objects import sinx_tilde

patch = mp.MaxPatch()
obj = patch.place(sinx_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sinx_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,37,22],text:"sinx~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},slide:_t,"slide~":{code:`import maxpylang as mp
from maxpylang.objects import slide_tilde

patch = mp.MaxPatch()
obj = patch.place(slide_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('slide_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,40,22],text:"slide~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"snowfall~":{code:`import maxpylang as mp
from maxpylang.objects import snowfall_tilde

patch = mp.MaxPatch()
obj = patch.place(snowfall_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('snowfall_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,59,22],text:"snowfall~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"spectroscope~":{code:`import maxpylang as mp
from maxpylang.objects import spectroscope_tilde

patch = mp.MaxPatch()
obj = patch.place(spectroscope_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('spectroscope_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"spectroscope~",numinlets:2,numoutlets:1,outlettype:[""],patching_rect:[80,80,300,100],text:"spectroscope~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"spike~":{code:`import maxpylang as mp
from maxpylang.objects import spike_tilde

patch = mp.MaxPatch()
obj = patch.place(spike_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('spike_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["float"],patching_rect:[80,80,44,22],text:"spike~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},sprintf:gt,standalone:ft,"stash~":{code:`import maxpylang as mp
from maxpylang.objects import stash_tilde

patch = mp.MaxPatch()
obj = patch.place(stash_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('stash_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:4,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,44,22],text:"stash~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"stretch~":{code:`import maxpylang as mp
from maxpylang.objects import stretch_tilde

patch = mp.MaxPatch()
obj = patch.place(stretch_tilde('myname'))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('stretch_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["float","bang"],patching_rect:[80,80,52,22],text:"stretch~ myname"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},strippath:vt,"stutter~":{code:`import maxpylang as mp
from maxpylang.objects import stutter_tilde

patch = mp.MaxPatch()
obj = patch.place(stutter_tilde(1, 1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('stutter_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,49,22],text:"stutter~ 1 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"subdiv~":{code:`import maxpylang as mp
from maxpylang.objects import subdiv_tilde

patch = mp.MaxPatch()
obj = patch.place(subdiv_tilde(1))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('subdiv_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["signal","signal","int"],patching_rect:[80,80,50,22],text:"subdiv~ 1"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},substitute:xt,suckah:jt,suspend:yt,sustain:wt,swatch:zt,"swing~":{code:`import maxpylang as mp
from maxpylang.objects import swing_tilde

patch = mp.MaxPatch()
obj = patch.place(swing_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('swing_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["signal","signal","int"],patching_rect:[80,80,46,22],text:"swing~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},sxformat:kt,"sync~":{code:`import maxpylang as mp
from maxpylang.objects import sync_tilde

patch = mp.MaxPatch()
obj = patch.place(sync_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('sync_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["signal","","int"],patching_rect:[80,80,40,22],text:"sync~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},sysexin:At,"table~":{code:`import maxpylang as mp
from maxpylang.objects import table_tilde

patch = mp.MaxPatch()
obj = patch.place(table_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('table_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,42,22],saved_object_attributes:{embed:0,name:"",parameter_enable:0,parameter_mappable:0,range:128,size:128},text:"table~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"tanx~":{code:`import maxpylang as mp
from maxpylang.objects import tanx_tilde

patch = mp.MaxPatch()
obj = patch.place(tanx_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('tanx_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,38,22],text:"tanx~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"techno~":{code:`import maxpylang as mp
from maxpylang.objects import techno_tilde

patch = mp.MaxPatch()
obj = patch.place(techno_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('techno_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["signal","signal","signal"],patching_rect:[80,80,52,22],text:"techno~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},text:Mt,textbutton:Pt,textedit:qt,themecolor:Xt,thispatcher:Nt,"thispoly~":{code:`import maxpylang as mp
from maxpylang.objects import thispoly_tilde

patch = mp.MaxPatch()
obj = patch.place(thispoly_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('thispoly_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:3,outlettype:["int","int","int"],patching_rect:[80,80,56,22],text:"thispoly~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},timepoint:Vt,timer:$t,togedge:Tt,touchin:Ct,touchout:Dt,translate:Qt,transport:St,"triangle~":{code:`import maxpylang as mp
from maxpylang.objects import triangle_tilde

patch = mp.MaxPatch()
obj = patch.place(triangle_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('triangle_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,55,22],text:"triangle~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"trunc~":{code:`import maxpylang as mp
from maxpylang.objects import trunc_tilde

patch = mp.MaxPatch()
obj = patch.place(trunc_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('trunc_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,42,22],text:"trunc~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"twist~":{code:`import maxpylang as mp
from maxpylang.objects import twist_tilde

patch = mp.MaxPatch()
obj = patch.place(twist_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('twist_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,40,22],text:"twist~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"typeroute~":{code:`import maxpylang as mp
from maxpylang.objects import typeroute_tilde

patch = mp.MaxPatch()
obj = patch.place(typeroute_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('typeroute_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:6,outlettype:["signal","bang","int","float","","list"],patching_rect:[80,80,66,22],text:"typeroute~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},ubutton:Bt,udpreceive:Et,udpsend:Ft,universal:Gt,unjoin:Ht,"updown~":{code:`import maxpylang as mp
from maxpylang.objects import updown_tilde

patch = mp.MaxPatch()
obj = patch.place(updown_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('updown_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,58,22],text:"updown~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},vdp:It,"vectral~":{code:`import maxpylang as mp
from maxpylang.objects import vectral_tilde

patch = mp.MaxPatch()
obj = patch.place(vectral_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('vectral_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:3,numoutlets:1,outlettype:["signal"],patching_rect:[80,80,51,22],text:"vectral~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},vexpr:Jt,vstscan:Kt,"vst~":{code:`import maxpylang as mp
from maxpylang.objects import vst_tilde

patch = mp.MaxPatch()
obj = patch.place(vst_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('vst_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{autosave:1,bgmode:0,border:0,clickthrough:0,id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:8,offset:[0,0],outlettype:["signal","signal","","list","int","","",""],patching_rect:[80,80,31,22],save:["#N","vst~","loaduniqueid",0,";"],saved_attribute_attributes:{valueof:{parameter_invisible:1,parameter_longname:"vst~",parameter_shortname:"vst~",parameter_type:3}},saved_object_attributes:{parameter_enable:1,parameter_mappable:0},text:"vst~",varname:"vst~",viewvisibility:0}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"waveform~":{code:`import maxpylang as mp
from maxpylang.objects import waveform_tilde

patch = mp.MaxPatch()
obj = patch.place(waveform_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('waveform_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{buffername:"",id:"obj-1",maxclass:"waveform~",numinlets:5,numoutlets:6,outlettype:["float","float","float","float","list",""],patching_rect:[80,80,256,64],text:"waveform~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"what~":{code:`import maxpylang as mp
from maxpylang.objects import what_tilde

patch = mp.MaxPatch()
obj = patch.place(what_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('what_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","int"],patching_rect:[80,80,41,22],text:"what~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},when:Lt,"where~":{code:`import maxpylang as mp
from maxpylang.objects import where_tilde

patch = mp.MaxPatch()
obj = patch.place(where_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('where_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,48,22],text:"where~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"windowed-fft~":{code:`import maxpylang as mp
from maxpylang.objects import windowed_fft_tilde

patch = mp.MaxPatch()
obj = patch.place(windowed_fft_tilde(512, 512))[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('windowed_fft_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,83,22],text:"windowed-fft~ 512 512"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},xbendin:Ot,xbendout:Rt,xctlin:Ut,xctlout:Wt,xmidiin:Yt,xnotein:Zt,xnoteout:en,"zerox~":{code:`import maxpylang as mp
from maxpylang.objects import zerox_tilde

patch = mp.MaxPatch()
obj = patch.place(zerox_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zerox_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:1,numoutlets:2,outlettype:["signal","signal"],patching_rect:[80,80,45,22],text:"zerox~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zigzag~":{code:`import maxpylang as mp
from maxpylang.objects import zigzag_tilde

patch = mp.MaxPatch()
obj = patch.place(zigzag_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zigzag_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:4,outlettype:["signal","signal","","bang"],patching_rect:[80,80,50,22],text:"zigzag~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},zl:tn,"zl.ecils":{code:`import maxpylang as mp
from maxpylang.objects import zl_ecils

patch = mp.MaxPatch()
obj = patch.place(zl_ecils)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_ecils')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,45,22],text:"zl.ecils"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.indexmap":{code:`import maxpylang as mp
from maxpylang.objects import zl_indexmap

patch = mp.MaxPatch()
obj = patch.place(zl_indexmap)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_indexmap')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,73,22],text:"zl.indexmap"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.iter":{code:`import maxpylang as mp
from maxpylang.objects import zl_iter

patch = mp.MaxPatch()
obj = patch.place(zl_iter)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_iter')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,37,22],text:"zl.iter"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.lace":{code:`import maxpylang as mp
from maxpylang.objects import zl_lace

patch = mp.MaxPatch()
obj = patch.place(zl_lace)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_lace')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,43,22],text:"zl.lace"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.lookup":{code:`import maxpylang as mp
from maxpylang.objects import zl_lookup

patch = mp.MaxPatch()
obj = patch.place(zl_lookup)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_lookup')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,56,22],text:"zl.lookup"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.mth":{code:`import maxpylang as mp
from maxpylang.objects import zl_mth

patch = mp.MaxPatch()
obj = patch.place(zl_mth)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_mth')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,41,22],text:"zl.mth"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.reg":{code:`import maxpylang as mp
from maxpylang.objects import zl_reg

patch = mp.MaxPatch()
obj = patch.place(zl_reg)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_reg')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,38,22],text:"zl.reg"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.scramble":{code:`import maxpylang as mp
from maxpylang.objects import zl_scramble

patch = mp.MaxPatch()
obj = patch.place(zl_scramble)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_scramble')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,69,22],text:"zl.scramble"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.sect":{code:`import maxpylang as mp
from maxpylang.objects import zl_sect

patch = mp.MaxPatch()
obj = patch.place(zl_sect)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_sect')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,43,22],text:"zl.sect"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.stream":{code:`import maxpylang as mp
from maxpylang.objects import zl_stream

patch = mp.MaxPatch()
obj = patch.place(zl_stream)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_stream')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,57,22],text:"zl.stream"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.sub":{code:`import maxpylang as mp
from maxpylang.objects import zl_sub

patch = mp.MaxPatch()
obj = patch.place(zl_sub)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_sub')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,40,22],text:"zl.sub"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.swap":{code:`import maxpylang as mp
from maxpylang.objects import zl_swap

patch = mp.MaxPatch()
obj = patch.place(zl_swap)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_swap')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,49,22],text:"zl.swap"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.thin":{code:`import maxpylang as mp
from maxpylang.objects import zl_thin

patch = mp.MaxPatch()
obj = patch.place(zl_thin)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_thin')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,40,22],text:"zl.thin"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.union":{code:`import maxpylang as mp
from maxpylang.objects import zl_union

patch = mp.MaxPatch()
obj = patch.place(zl_union)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_union')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,50,22],text:"zl.union"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zl.unique":{code:`import maxpylang as mp
from maxpylang.objects import zl_unique

patch = mp.MaxPatch()
obj = patch.place(zl_unique)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zl_unique')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"newobj",numinlets:2,numoutlets:2,outlettype:["",""],patching_rect:[80,80,57,22],text:"zl.unique"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}},"zplane~":{code:`import maxpylang as mp
from maxpylang.objects import zplane_tilde

patch = mp.MaxPatch()
obj = patch.place(zplane_tilde)[0]
# connect it: patch.connect((obj.outs[0], other.ins[0]))
patch.save('zplane_tilde')
`,patch:{patcher:{appversion:{architecture:"x64",major:8,minor:1,modernui:1,revision:11},assistshowspatchername:0,autosave:0,bglocked:0,bottomtoolbarpinned:0,boxanimatetime:200,boxes:[{box:{id:"obj-1",maxclass:"zplane~",numinlets:5,numoutlets:4,outlettype:["list","list","list","list"],patching_rect:[80,80,256,256],text:"zplane~"}}],classnamespace:"box",default_fontface:0,default_fontname:"Arial",default_fontsize:12,dependency_cache:[],description:"",devicewidth:0,digest:"",enablehscroll:1,enablevscroll:1,fileversion:1,gridonopen:1,gridsize:[15,15],gridsnaponopen:1,lefttoolbarpinned:0,lines:[],objectsnaponopen:1,openinpresentation:0,rect:[34,87,1372,779],righttoolbarpinned:0,statusbarvisible:2,style:"",subpatcher_template:"",tags:"",tallnewobj:0,toolbars_unpinned_last_save:0,toolbarvisible:1,toptoolbarpinned:0}}}};export{e as absolutepath,t as active,n as adstatus,o as attrui,a as autopattr,i as bendout,s as bgcolor,l as bline,p as borax,c as bpatcher,r as capture,b as cartopol,d as chooser,m as clip,h as closebang,u as colorpicker,_ as combine,g as conformpath,f as console,v as cpuclock,x as crosspatch,j as ctlout,y as cycle,w as decode,nn as default,z as defer,k as deferlow,A as detonate,M as dialog,P as dropfile,q as error,X as filedate,N as filein,V as filepath,$ as filewatch,T as filterdesign,C as filterdetail,D as folder,Q as follow,S as fontlist,B as fpic,E as freebang,F as fswap,G as gen,H as gestalt,I as getattr,J as grab,K as gswitch2,L as hi,O as hint,R as hover,U as imovie,W as inlet,Y as itable,Z as js,ee as jstrigger,te as jsui,ne as jweb,oe as lcd,ae as linedrive,ie as mappings,se as matrix,le as maxurl,pe as menubar,ce as midiflush,re as midiin,be as midiinfo,de as midiout,me as midiselect,he as modifiers,ue as mousefilter,_e as mousestate,ge as movie,fe as mpeconfig,ve as mpeformat,xe as mpeparse,je as mtr,ye as multirange,we as mxj,ze as next,ke as nodes,Ae as noteout,Me as nrpnin,Pe as nrpnout,qe as numkey,Xe as onecopy,Ne as opendialog,Ve as out,$e as outlet,Te as past,Ce as patcher,De as patcherargs,Qe as pattr,Se as pattrforward,Be as pattrhub,Ee as pattrmarker,Fe as pattrstorage,Ge as pcontrol,He as pgmout,Ie as pictctrl,Je as playbar,Ke as poltocar,Le as poly,Oe as polyin,Re as polymidiin,Ue as polyout,We as pong,Ye as preset,Ze as print,et as prob,tt as pvar,nt as qlim,ot as qlist,at as quickthresh,it as regexp,st as relativepath,lt as rpnin,pt as rpnout,ct as rtin,rt as savebang,bt as savedialog,dt as screensize,mt as seq,ht as serial,ut as setclock,_t as slide,gt as sprintf,ft as standalone,vt as strippath,xt as substitute,jt as suckah,yt as suspend,wt as sustain,zt as swatch,kt as sxformat,At as sysexin,Mt as text,Pt as textbutton,qt as textedit,Xt as themecolor,Nt as thispatcher,Vt as timepoint,$t as timer,Tt as togedge,Ct as touchin,Dt as touchout,Qt as translate,St as transport,Bt as ubutton,Et as udpreceive,Ft as udpsend,Gt as universal,Ht as unjoin,It as vdp,Jt as vexpr,Kt as vstscan,Lt as when,Ot as xbendin,Rt as xbendout,Ut as xctlin,Wt as xctlout,Yt as xmidiin,Zt as xnotein,en as xnoteout,tn as zl};
