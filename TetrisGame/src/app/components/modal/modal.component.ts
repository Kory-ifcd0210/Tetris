import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
    selector: 'app-modal',
    imports: [],
    templateUrl: './modal.component.html',
    styleUrl: './modal.component.css'
})
export class ModalComponent {
  @Input() title!: string;
  @Input() message!: string;
  @Input() mainButtonText!: string;
  @Input() showModal: boolean = false;
  @Output() closeModal = new EventEmitter<void>();
  @Output() mainButtonClick = new EventEmitter<void>();

  handleMainButton(): void {
    this.mainButtonClick.emit();
  }

  handleCloseButton(): void {
    this.closeModal.emit();
  }

}
