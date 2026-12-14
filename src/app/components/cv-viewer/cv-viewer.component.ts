import { ChangeDetectorRef, Component, ElementRef, ViewChild, inject } from '@angular/core';

export const CV_PDF = 'cv/guillermo-mateos-cv.pdf';
const DIALOG_ID = 'cv-viewer';

/** Abre el visor del CV. Sin JavaScript, o con Ctrl/Cmd/Mayús, el enlace abre el PDF tal cual. */
export function openCv(e: MouseEvent): void {
  const dialog = document.getElementById(DIALOG_ID) as HTMLDialogElement | null;
  if (!dialog || e.ctrlKey || e.metaKey || e.shiftKey) return;
  e.preventDefault();
  dialog.dispatchEvent(new Event('cvopen'));
  dialog.showModal();
}

@Component({
  selector: 'app-cv-viewer',
  standalone: true,
  template: `
  <dialog id="cv-viewer" class="cvv" aria-labelledby="cvv-t" #dialog (click)="onDialogClick($event)" (cvopen)="shown = true" (close)="zoomed = false">
    <div class="cvv-bar">
      <div class="cvv-id">
        <span class="cvv-ic" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z"/><path d="M14 3v5h5M9 13h6M9 17h4"/></svg>
        </span>
        <div>
          <b id="cvv-t">Currículum</b>
          <small>PDF · 1 página</small>
        </div>
      </div>
      <div class="cvv-acts">
        <button class="icon-btn cvv-zoom" type="button" (click)="toggleZoom()" [attr.aria-pressed]="zoomed" [attr.aria-label]="zoomed ? 'Ver la página entera' : 'Ampliar'">
          @if (zoomed) {
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6"/></svg>
          } @else {
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4M8 11h6M11 8v6"/></svg>
          }
        </button>
        <a class="btn btn-o btn-sm cvv-open" [href]="pdf" target="_blank" rel="noopener" aria-label="Abrir PDF en otra pestaña">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/></svg>
          <span>Abrir PDF</span>
        </a>
        <a class="btn btn-p btn-sm" [href]="pdf" download="Guillermo Mateos - CV.pdf">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4v12M7 11l5 5 5-5M5 20h14"/></svg>
          Descargar
        </a>
        <button class="icon-btn" type="button" (click)="dialog.close()" aria-label="Cerrar" autofocus>
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>
        </button>
      </div>
    </div>

    <div class="cvv-body" [class.zoom]="zoomed" #body>
      <!-- La imagen (230 KB) solo se pide la primera vez que alguien abre el visor -->
      @if (shown) {
        <img class="cvv-page" src="cv/guillermo-mateos-cv.webp" width="1600" height="2263" decoding="async"
             alt="Currículum de Guillermo Mateos: perfil, experiencia, formación y habilidades. El PDF tiene el mismo contenido en texto."
             (click)="toggleZoom($event)">
        <p class="cvv-hint">Pulsa la página para ampliarla</p>
      }
    </div>
  </dialog>
  `,
})
export class CvViewerComponent {
  @ViewChild('dialog') private dialogRef!: ElementRef<HTMLDialogElement>;
  @ViewChild('body') private bodyRef!: ElementRef<HTMLElement>;
  readonly pdf = CV_PDF;
  zoomed = false;
  shown = false;

  private cdr = inject(ChangeDetectorRef);

  // Un clic en el fondo oscuro llega al propio <dialog>: cierra, como cualquier ventana emergente.
  onDialogClick(e: MouseEvent): void {
    if (e.target === this.dialogRef.nativeElement) this.dialogRef.nativeElement.close();
  }

  // Alterna página entera / ampliada y deja a la vista el punto tocado (o el centro, desde el botón).
  toggleZoom(e?: MouseEvent): void {
    const body = this.bodyRef.nativeElement;
    const img = body.querySelector('img') as HTMLImageElement;
    const r = img.getBoundingClientRect();
    const b = body.getBoundingClientRect();
    const fx = e ? (e.clientX - r.left) / r.width : 0.5;
    const fy = ((e ? e.clientY : b.top + b.height / 2) - r.top) / r.height;

    this.zoomed = !this.zoomed;
    this.cdr.detectChanges();

    body.scrollLeft = img.offsetLeft + fx * img.offsetWidth - body.clientWidth / 2;
    body.scrollTop = img.offsetTop + fy * img.offsetHeight - body.clientHeight / 2;
  }
}
