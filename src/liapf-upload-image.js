import { Okalit, defineElement, html } from "@okalit/core";

import styles from "./liapf-upload-image.css?inline";

import '@catalogs/liapf-icons/liapf-icons.js';

@defineElement({
  tag: "liapf-upload-image",
  styles: [styles],
  props: [
    { accept: { type: String, value: "image/*" } },
    { maxSize: { type: Number, value: 25 } },
    { previewUrl: { type: String, value: "" } },
    { fileName: { type: String, value: "" } },
    { fileSize: { type: Number, value: 0 } },
    { hasFile: { type: Boolean, value: false } },
  ],
})
export class LiapfUploadImage extends Okalit {
  _triggerSelect() {
    const input = this.shadowRoot.querySelector('#fileInput');
    if (input) input.click();
  }

  _handleFileChange(e) {
    const file = e.target.files && e.target.files[0];
    if (!file) return;

    const name = file.name;
    this.fileName.value = name.length > 28 ? name.substring(0, 25) + '···' : name;

    this.fileSize.value = (file.size / (1024 * 1024)).toFixed(1) + ' MB';

    const reader = new FileReader();
    reader.onload = (event) => {
      this.previewUrl.value = event.target.result;
      this.hasFile.value = true;

      this.output('on:file-selected', { file, previewUrl: this.previewUrl.value });
    };
    reader.readAsDataURL(file);
  }

  render() {
    return html`
      <input 
        type="file" 
        id="fileInput" 
        class="hidden-input" 
        accept="${this.accept.value}" 
        @change="${this._handleFileChange}" 
      />

      <div class="upload-card" @click="${this._triggerSelect}">
        ${!this.hasFile.value ? this.renderEmptyState() : this.renderPreviewState()}
      </div>
    `;
  }

  renderEmptyState() {
    return html`
      <div class="empty-state">
        <div class="icon-circle">
          <liapf-icons icon="picture"></liapf-icons>
        </div>
        <p class="empty-title">Tap to select a file</p>
        <p class="empty-subtitle">JPG, PNG or GIF (Máx. ${this.maxSize.value}MB)</p>
      </div>
    `;
  }

  renderPreviewState() {
    return html`
      <div class="preview-state">
        <div class="image-wrapper">
          <img src="${this.previewUrl.value}" alt="Preview" class="preview-image" />
          
          <div class="status-badge">
            <span class="status-dot"></span>
            Ready to upload
          </div>
        </div>

        <div class="file-details">
          <span class="file-name">${this.fileName.value}</span>
          <span class="file-size">${this.fileSize.value}</span>
        </div>
      </div>
    `;
  }
}
