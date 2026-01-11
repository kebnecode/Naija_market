import Swal from 'sweetalert2';

class Notifications {
  // Success notification
  success(title, message) {
    return Swal.fire({
      icon: 'success',
      title: title,
      text: message,
      timer: 3000,
      showConfirmButton: false
    });
  }

  // Error notification
  error(title, message) {
    return Swal.fire({
      icon: 'error',
      title: title,
      text: message,
      timer: 5000,
      showConfirmButton: true
    });
  }

  // Warning notification
  warning(title, message) {
    return Swal.fire({
      icon: 'warning',
      title: title,
      text: message,
      timer: 5000,
      showConfirmButton: true
    });
  }

  // Info notification
  info(title, message) {
    return Swal.fire({
      icon: 'info',
      title: title,
      text: message,
      timer: 3000,
      showConfirmButton: false
    });
  }

  // Confirmation dialog
  confirm(title, message, confirmText = 'Yes, proceed!', cancelText = 'Cancel') {
    return Swal.fire({
      title: title,
      text: message,
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: confirmText,
      cancelButtonText: cancelText
    });
  }

  // Loading notification
  loading(message = 'Processing...') {
    Swal.fire({
      title: message,
      allowOutsideClick: false,
      showConfirmButton: false,
      willOpen: () => {
        Swal.showLoading();
      }
    });
  }

  // Close loading notification
  close() {
    Swal.close();
  }

  // Custom notification with options
  custom(options) {
    return Swal.fire({
      ...options
    });
  }
}

export default new Notifications();