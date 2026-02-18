
const CLOUD_NAME = 'djuln9d9t';
const UPLOAD_PRESET = 'Almacenamiento_en_la_Nube';

const fileInput = document.getElementById('fileInput');
const preview = document.getElementById('preview');
const uploadButton = document.getElementById('uploadButton');
const loading = document.getElementById('loading');
const errorDiv = document.getElementById('error');
const uploaded = document.getElementById('uploaded');

// 1. Previsualizar imagen al seleccionarla
fileInput.addEventListener('change', () => {
    const file = fileInput.files[0];
    errorDiv.style.display = 'none';

    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            preview.src = e.target.result;
            preview.style.display = 'block';
        };
        reader.readAsDataURL(file);
    } else {
        errorDiv.textContent = 'Por favor selecciona una imagen válida (jpg, png, etc.)';
        errorDiv.style.display = 'block';
        preview.style.display = 'none';
    }
});

// 2. Subir imagen al hacer clic
uploadButton.addEventListener('click', () => {
    const file = fileInput.files[0];

    if (!file || !file.type.startsWith('image/')) {
        errorDiv.textContent = 'Selecciona una imagen antes de subir';
        errorDiv.style.display = 'block';
        return;
    }

    // Estado de carga
    uploadButton.disabled = true;
    loading.style.display = 'block';
    errorDiv.style.display = 'none';
    uploaded.style.display = 'none';

    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', UPLOAD_PRESET);

    fetch(`https://api.cloudinary.com/v1_1/${CLOUD_NAME}/upload`, {
        method: 'POST',
        body: formData
    })
        .then(response => {
            if (!response.ok) {
                throw new Error(`Error ${response.status}: ${response.statusText}`);
            }
            return response.json();
        })
        .then(data => {
            uploaded.src = data.secure_url;
            uploaded.style.display = 'block';
            loading.style.display = 'none';
            uploadButton.disabled = false;
            console.log('Imagen subida:', data.secure_url);
        })
        .catch(error => {
            errorDiv.textContent = error.message || 'Error al subir la imagen. Revisa tu conexión o configuración.';
            errorDiv.style.display = 'block';
            loading.style.display = 'none';
            uploadButton.disabled = false;
        });
});