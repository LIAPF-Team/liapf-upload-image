# LiapfUploadImage

A component description

## Installation

```bash
okalit add liapf-upload-image --registry github.com/LIAPF-Team/liapf-upload-image
```

Or manually copy to your project:

```bash
# The component will be installed in src/catalogs/liapf-upload-image/
```

## Usage

```js
import '@catalogs/liapf-upload-image/liapf-upload-image.js';
```

```html
<liapf-upload-image
  accept="image/*"
  maxSize="25"
  previewUrl=""
  fileName=""
  fileSize="0"
  hasFile="false"
  @on:file-selected="${handler}"
></liapf-upload-image>
```

## Props

| Name | Type | Default |
|------|------|---------|
| `accept` | `String` | `"image/*"` |
| `maxSize` | `Number` | `25` |
| `previewUrl` | `String` | `""` |
| `fileName` | `String` | `""` |
| `fileSize` | `Number` | `0` |
| `hasFile` | `Boolean` | `false` |

## Events

| Name |
|------|
| `on:file-selected` |

## License

MIT
