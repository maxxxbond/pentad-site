---
title: Configure sidebar widgets or write a Pentad widget
nav: Widgets
description: Arrange Pentad's widgets, install one from a link, or write your own with a manifest and a QML file.
---

Every part of the bar and the side menus is a widget. Built-in widgets use the same manifest format as yours.

[Preview the sidebar widgets in the catalog](/widgets/) to see which panel each one fits. The browser previews use sample data; you can’t install a widget from the catalog yet. To add a widget you already trust, use the repository-link method below.

## Arrange them

**Settings → Widgets → Edit layout.** The bar turns into five drop zones; drag a widget and a ghost shows where it will land. Pick a preset (Classic, Quiet, Monitor or Studio) or save your own arrangement as a preset.

## Install one from a link

A widget shared in a git repository installs from **Settings → Widgets → From a link**, which also updates and removes it.

> **Widgets run with your permissions.** Widgets run with your user's rights. Install only from people you trust.

## Write your own

A widget is a folder in `~/.config/pentad/plugins/` with two files: `manifest.json` says what it is, and a QML file draws it. No build step, no source checkout.

```sh
mkdir -p ~/.config/pentad/plugins/ada.greeting
```

```json title="manifest.json"
{
  "id": "ada.greeting",
  "name": "Greeting",
  "version": "1.0.0",
  "apiVersion": 1,
  "entry": "View.qml",
  "allowedSlots": ["sidebar-left", "sidebar-right"],
  "pentads": ["left-menu", "right-menu"]
}
```

```qml title="View.qml"
import QtQuick
import qs.components
import qs.theme

Item {
    id: root

    required property string instanceId
    required property var context
    required property var settings
    required property var services
    required property var controller

    implicitWidth: label.implicitWidth
    implicitHeight: label.implicitHeight

    PentadText {
        id: label
        text: root.services.text("Hello")
        textFormat: Text.PlainText
        role: "section"
    }
}
```

Start the `id` with your own name, not with `pentad.`. Then open **Settings → Widgets**, find it in the list and add it to a section. Finding a widget only makes it available; it is never placed by itself.

### Where a widget can go

| Section (`pentads`) | Where | Slots (`allowedSlots`) |
| --- | --- | --- |
| `left-menu` | The left menu | `sidebar-left` |
| `left` | Left end of the bar | `navigation`, `telemetry` |
| `center` | Middle of the bar | `center` |
| `right` | Right end of the bar | `tools`, `system` |
| `right-menu` | The control center | `sidebar-right` |

A bar section is one line high, so a widget there is an icon or a short label. A menu has room for rows and buttons.

### While you work on it

- A change to `manifest.json` is picked up while Pentad runs; a change to QML shows after `pentad restart`.
- Not in the list? The manifest has a mistake. `pentad logs` names the folder and the reason on a line starting with `Widget manifest`.
- Settings fields (`text`, `integer`, `number`, `boolean`, `select`, `color`) become controls on the widget's own settings page.

### Go further

- [Create a widget](https://github.com/maxxxbond/pentad/blob/main/docs/development/create-a-widget.md), the full eight-step guide, with the finished [example](https://github.com/maxxxbond/pentad/tree/main/packages/widget-api/v1/examples/greeting)
- [Widget API reference](https://github.com/maxxxbond/pentad/blob/main/packages/widget-api/v1/README.md): every manifest key, service and limit
- [Widget design](https://github.com/maxxxbond/pentad/blob/main/docs/development/widgets.md): icons, shapes, motion and type

The API is experimental and may still change.
