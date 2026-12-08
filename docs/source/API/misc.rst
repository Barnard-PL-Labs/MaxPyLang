=========================
Warnings and object data
=========================

The six warnings maxpylang raises; see :doc:`../guide/checks` and the
:doc:`../guide/checks/rules`. ``UnknownObjectWarning`` is importable from
``maxpylang.exceptions``, the others from ``maxpylang``. ``MessageWarning`` and
``DeviceWarning`` are kinds of ``GraphWarning``.

.. autoclass:: maxpylang.exceptions.UnknownObjectWarning

.. autoclass:: maxpylang.AttributeWarning

.. autoclass:: maxpylang.ConnectionWarning

.. autoclass:: maxpylang.GraphWarning

.. autoclass:: maxpylang.MessageWarning

.. autoclass:: maxpylang.DeviceWarning

.. autofunction:: maxpylang.import_objs
