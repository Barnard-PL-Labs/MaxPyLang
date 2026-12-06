"""
tools.obj.text

Methods that deal with MaxObject text. 

    parse_text() --> parse given text into name, args, attribs
    update_text() --> update MaxObject dict with name, args, attribs
"""

import json
import os
import re

_TYPED = {}


def typed_name(name, obj_info_folder):
    """
    The name to write in the box for a MaxObject name.

    maxpylang's data files spell the operators out, since `+` cannot be a file name or a
    Python name, and the stubs carry those names: `plus`, `times`, `greaterthan`. Max does
    not know the spelled-out control operators ("plus: No such object"), so they are written
    as the symbol typed in Max: `plus` as `+`. The audio ones (`plus~`, `times~`) are names
    Max accepts and are left alone, as is every name that is not an operator.
    """
    if obj_info_folder not in _TYPED:
        with open(os.path.join(obj_info_folder, "obj_aliases.json"), encoding="utf-8") as f:
            aliases = json.load(f)
        _TYPED[obj_info_folder] = {spelled: typed for typed, spelled in aliases.items()
                                   if not typed[0].isalnum() and "~" not in spelled}
    return _TYPED[obj_info_folder].get(name, name)


def parse_text(self, text):
    """
    Helper function for building objects.

    Parses in-box text into name, arguments, and in-text attributes.

    name --> str
    args --> list of str
    text_attribs --> dict, {attribute_name: [vals]}
    """

    #split into pieces at whitespace; a double-quoted string is one piece, quotes kept,
    #as Max reads it: route "Send to..." has one argument
    text = re.findall(r'"[^"]*"|\S+', text) or [""]

    #name is first word
    name = text[0]
    args = []
    text_attribs = {}

    #first, get args:
    #args must come before attributes
    #so take all elements until you hit one that starts with @
    i=1
    while (i < len(text)) and (text[i][0] != "@"): 
        args.append(text[i])
        i+= 1

    #get attributes; delineated by @
    while (i < len(text)) and (text[i][0] == "@"):
        attrib_name = text[i][1:]

        i+= 1
        attrib_val = []
        while i < len(text) and (text[i][0] !="@"): #get values that come after attribute name
            attrib_val.append(text[i])
            i+= 1

        #add attribute, val to dictionary
        text_attribs[attrib_name] = attrib_val

    #log extraneous text
    if i < len(text): 
        print(name, ": extraneous arguments", " ".join(text[i:]))
    
    args = self.get_typed_args(args)
    
    return name, args, text_attribs



def update_text(self):
    """
    Update text in MaxObject dict with name/args/attributes. 
    """
    self._dict['box']['text'] = self.get_text()

    return


def get_text(self):
    """
    Get text field for MaxObject dict from self.name/args/text_attribs. 
    """
    
    if self._name != "message":
        text = typed_name(self._name, self.obj_info_folder)
    else:
        text = ""

    if len(self._args) != 0:
        str_args = [str(x) for x in self._args]
        text += " " + " ".join(str_args)

    for attrib, val in self._text_attribs.items():
        text += " @" + str(attrib)
        if val is not None:
            text += " " + " ".join(val)
    
    return text

