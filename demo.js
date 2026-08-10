import '@okalit/demo-components';
import './src/liapf-upload-image.js';

const demo = document.querySelector('#demo');

demo.setComponents([
  {
    name: 'LiapfUploadImage',
    tag: 'liapf-upload-image',
    description: 'A custom web component for uploading and previewing images.',
    import: () => import('./src/liapf-upload-image.js'),
    props: [
      { accept: { type: String, value: "image/*" } },
      { maxSize: { type: Number, value: 25 } },
      { previewUrl: { type: String, value: "" } },
      { fileName: { type: String, value: "" } },
      { fileSize: { type: Number, value: 0 } },
      { hasFile: { type: Boolean, value: false } },
    ],
    slots: [],
    events: ['on:file-selected'],
    channels: [],
  },
]);
