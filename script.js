// Form Data
const formData = {
    name: '',
    title: '',
    phone: '',
    email: '',
    address: '',
    image: null
};

// Get all form elements
const form = document.getElementById('signatureForm');
const nameInput = document.getElementById('name');
const titleInput = document.getElementById('title');
const phoneInput = document.getElementById('phone');
const emailInput = document.getElementById('email');
const addressInput = document.getElementById('address');
const imageUpload = document.getElementById('imageUpload');
const uploadedImage = document.getElementById('uploadedImage');
const imagePreview = document.getElementById('imagePreview');
const submitBtn = form.querySelector('.submit-btn');
const successMessage = document.getElementById('successMessage');

// Preview elements
const previewCard = document.getElementById('previewCard');
const previewName = document.getElementById('previewName');
const previewTitle = document.getElementById('previewTitle');
const previewPhone = document.getElementById('previewPhone');
const previewEmail = document.getElementById('previewEmail');
const previewAddress = document.getElementById('previewAddress');
const previewImage = document.getElementById('previewImage');
const previewUserIcon = document.querySelector('.preview-user-icon');

// Image Upload Handler
imageUpload.addEventListener('change', function (e) {
    const file = e.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = function (event) {
            formData.image = event.target.result;
            uploadedImage.src = event.target.result;
            uploadedImage.style.display = 'block';
            imagePreview.querySelector('.upload-icon').style.display = 'none';

            // Update preview
            previewImage.src = event.target.result;
            previewImage.style.display = 'block';
            if (previewUserIcon) {
                previewUserIcon.style.display = 'none';
            }

            // Add scale animation
            uploadedImage.style.animation = 'fadeIn 0.3s ease';
        };
        reader.readAsDataURL(file);
    }
});

// Input handlers with live preview
nameInput.addEventListener('input', function (e) {
    formData.name = e.target.value;
    updatePreview();
    clearError(this);
});

titleInput.addEventListener('input', function (e) {
    formData.title = e.target.value;
    updatePreview();
    clearError(this);
});

phoneInput.addEventListener('input', function (e) {
    formData.phone = e.target.value;
    updatePreview();
    clearError(this);
});

emailInput.addEventListener('input', function (e) {
    formData.email = e.target.value;
    updatePreview();
    clearError(this);
});

addressInput.addEventListener('input', function (e) {
    formData.address = e.target.value;
    updatePreview();
    clearError(this);
});

// Focus/Blur effects for inputs
const allInputs = document.querySelectorAll('.input');
allInputs.forEach(input => {
    input.addEventListener('focus', function () {
        const wrapper = this.closest('.input-wrapper');
        const icon = wrapper.querySelector('.input-icon');
        if (icon) {
            icon.style.color = '#334155';
            icon.style.transform = 'translateY(-50%) scale(1.1)';
        }
    });

    input.addEventListener('blur', function () {
        const wrapper = this.closest('.input-wrapper');
        const icon = wrapper.querySelector('.input-icon');
        if (icon) {
            icon.style.color = '#94a3b8';
            icon.style.transform = 'translateY(-50%) scale(1)';
        }
    });
});

// Update preview
function updatePreview() {
    const hasData = formData.name || formData.title || formData.phone || formData.email || formData.address;

    if (hasData) {
        previewCard.style.display = 'block';
        previewCard.classList.add('show-preview');
    }

    // Update name
    if (formData.name) {
        previewName.textContent = formData.name.toUpperCase();
        previewName.classList.remove('faded');
    } else {
        previewName.textContent = 'FRANCISCO ANDRADE';
        previewName.classList.add('faded');
    }

    // Update title
    if (formData.title) {
        previewTitle.textContent = formData.title.toUpperCase();
        previewTitle.classList.remove('faded');
    } else {
        previewTitle.textContent = 'MANAGER';
        previewTitle.classList.add('faded');
    }

    // Update phone
    const phoneField = previewPhone.closest('.preview-field');
    if (formData.phone) {
        previewPhone.textContent = formData.phone;
        phoneField.classList.remove('faded');
    } else {
        previewPhone.textContent = '123-456-7890';
        phoneField.classList.add('faded');
    }

    // Update email
    const emailField = previewEmail.closest('.preview-field');
    if (formData.email) {
        previewEmail.textContent = formData.email;
        emailField.classList.remove('faded');
    } else {
        previewEmail.textContent = 'hello@youremail.com';
        emailField.classList.add('faded');
    }

    // Update address
    const addressField = previewAddress.closest('.preview-field');
    if (formData.address) {
        previewAddress.textContent = formData.address;
        addressField.classList.remove('faded');
    } else {
        previewAddress.textContent = '123 Anywhere St., Any City';
        addressField.classList.add('faded');
    }
}

// Clear error
function clearError(input) {
    input.classList.remove('error');
    const formField = input.closest('.form-field');
    const errorMsg = formField.querySelector('.error-message');
    errorMsg.textContent = '';
    errorMsg.classList.remove('show');
}

// Show error
function showError(input, message) {
    input.classList.add('error');
    const formField = input.closest('.form-field');
    const errorMsg = formField.querySelector('.error-message');
    errorMsg.textContent = message;
    errorMsg.classList.add('show');
}

// Validate form
function validateForm() {
    let isValid = true;

    // Clear all errors first
    allInputs.forEach(input => clearError(input));

    // Validate name
    if (!formData.name.trim()) {
        showError(nameInput, 'Name is required');
        isValid = false;
    }

    // Validate title
    if (!formData.title.trim()) {
        showError(titleInput, 'Title is required');
        isValid = false;
    }

    // Validate phone
    if (!formData.phone.trim()) {
        showError(phoneInput, 'Phone is required');
        isValid = false;
    }

    // Validate email
    if (!formData.email.trim()) {
        showError(emailInput, 'Email is required');
        isValid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        showError(emailInput, 'Invalid email format');
        isValid = false;
    }

    // Validate address
    if (!formData.address.trim()) {
        showError(addressInput, 'Address is required');
        isValid = false;
    }

    return isValid;
}

// Show success state
function showSuccess() {
    // Change button text
    const btnText = submitBtn.querySelector('.btn-text');
    const btnSuccess = submitBtn.querySelector('.btn-text-success');

    btnText.style.display = 'none';
    btnSuccess.style.display = 'flex';

    // Show success message
    successMessage.style.display = 'flex';
    successMessage.classList.remove('hide');

    // Reset after 3 seconds
    setTimeout(() => {
        btnText.style.display = 'flex';
        btnSuccess.style.display = 'none';

        successMessage.classList.add('hide');
        setTimeout(() => {
            successMessage.style.display = 'none';
            successMessage.classList.remove('hide');
        }, 300);
    }, 3000);
}

// Form submit handler
form.addEventListener('submit', function (e) {
    e.preventDefault();

    if (validateForm()) {
        showSuccess();

        // Here you can add code to actually generate the email template
        console.log('Form Data:', formData);

        // Scroll to preview
        setTimeout(() => {
            previewCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
        }, 500);
    } else {
        // Scroll to first error
        const firstError = document.querySelector('.input.error');
        if (firstError) {
            firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            firstError.focus();
        }
    }
});

// Add smooth hover effect to form card
const formCard = document.querySelector('.form-card');
formCard.addEventListener('mouseenter', function () {
    this.style.boxShadow = '0 25px 50px -12px rgba(0, 0, 0, 0.15)';
});

formCard.addEventListener('mouseleave', function () {
    this.style.boxShadow = '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)';
});

// Add smooth hover effect to preview image
const previewImageWrapper = document.querySelector('.preview-image');
if (previewImageWrapper) {
    previewImageWrapper.addEventListener('mouseenter', function () {
        this.style.transform = 'scale(1.05)';
    });

    previewImageWrapper.addEventListener('mouseleave', function () {
        this.style.transform = 'scale(1)';
    });
}

// Initialize
document.addEventListener('DOMContentLoaded', function () {
    // Add initial animations
    const fadeInElements = document.querySelectorAll('.fade-in');
    fadeInElements.forEach((el, index) => {
        el.style.animationDelay = `${0.2 + index * 0.1}s`;
    });
});
