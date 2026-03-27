// Canvas and context
const canvas = document.getElementById('meme-canvas');
const ctx = canvas.getContext('2d');

// State management
let currentImage = null;
let textElements = [];
let selectedTextIndex = -1;
let isDragging = false;
let dragOffset = { x: 0, y: 0 };
let currentFontSize = 40;
let currentTextColor = '#ffffff';

// Default canvas size
canvas.width = 800;
canvas.height = 600;

// Gallery images - will be loaded from Instant DB
let galleryImages = [
    // Default gallery images (using data URI SVGs for offline support)
    { 
        name: 'Drake', 
        url: 'data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22300%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23FF6B6B%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22140%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2224%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EDrake%20Template%3C%2Ftext%3E%3C%2Fsvg%3E'
    },
    { 
        name: 'Distracted Boyfriend', 
        url: 'data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22300%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%234ECDC4%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22130%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EDistracted%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22160%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EBoyfriend%3C%2Ftext%3E%3C%2Fsvg%3E'
    },
    { 
        name: 'Woman Yelling', 
        url: 'data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22300%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23FFE66D%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22130%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22black%22%20text-anchor%3D%22middle%22%3EWoman%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22160%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22black%22%20text-anchor%3D%22middle%22%3EYelling%3C%2Ftext%3E%3C%2Fsvg%3E'
    },
    { 
        name: 'Change My Mind', 
        url: 'data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22300%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%2395E1D3%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22130%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EChange%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22160%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EMy%20Mind%3C%2Ftext%3E%3C%2Fsvg%3E'
    },
    { 
        name: 'Expanding Brain', 
        url: 'data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22300%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23AA96DA%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22130%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EExpanding%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22160%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EBrain%3C%2Ftext%3E%3C%2Fsvg%3E'
    },
    { 
        name: 'This Is Fine', 
        url: 'data:image/svg+xml;charset=utf-8,%3Csvg%20width%3D%22300%22%20height%3D%22300%22%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%3E%3Crect%20width%3D%22300%22%20height%3D%22300%22%20fill%3D%22%23FCBAD3%22%2F%3E%3Ctext%20x%3D%22150%22%20y%3D%22130%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EThis%20Is%3C%2Ftext%3E%3Ctext%20x%3D%22150%22%20y%3D%22160%22%20font-family%3D%22Arial%2C%20sans-serif%22%20font-size%3D%2218%22%20font-weight%3D%22bold%22%20fill%3D%22white%22%20text-anchor%3D%22middle%22%3EFine%3C%2Ftext%3E%3C%2Fsvg%3E'
    }
];

// Initialize
document.addEventListener('DOMContentLoaded', async () => {
    initializeEventListeners();
    await loadGalleryFromDB();
    loadImageHistory();
    renderGallery();
    drawCanvas();
    loadSavedMemes();
});

// Load gallery images from Instant DB
async function loadGalleryFromDB() {
    try {
        if (typeof MemeAPI !== 'undefined') {
            const dbGallery = await MemeAPI.getGalleryImages();
            if (dbGallery && dbGallery.length > 0) {
                // Merge with default gallery
                galleryImages = [...galleryImages, ...dbGallery.map(img => ({
                    name: img.name,
                    url: img.url
                }))];
            }
        }
    } catch (error) {
        console.error('Error loading gallery from DB:', error);
    }
}

// Load saved memes from Instant DB
async function loadSavedMemes() {
    try {
        if (typeof MemeAPI !== 'undefined') {
            const memes = await MemeAPI.getAllMemes();
            if (memes && memes.length > 0) {
                // Add a section to load saved memes
                console.log('Loaded', memes.length, 'saved memes from Instant DB');
            }
        }
    } catch (error) {
        console.error('Error loading saved memes:', error);
    }
}

// Initialize event listeners
function initializeEventListeners() {
    // Image upload
    document.getElementById('image-upload').addEventListener('change', handleImageUpload);
    
    // Add text button
    document.getElementById('add-text-btn').addEventListener('click', addTextElement);
    
    // Enter key to add text
    document.getElementById('text-input').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            addTextElement();
        }
    });
    
    // Font size slider
    const fontSizeSlider = document.getElementById('font-size-slider');
    fontSizeSlider.addEventListener('input', (e) => {
        currentFontSize = parseInt(e.target.value);
        document.getElementById('font-size-value').textContent = currentFontSize;
        if (selectedTextIndex >= 0) {
            textElements[selectedTextIndex].fontSize = currentFontSize;
            drawCanvas();
        }
    });
    
    // Text color picker
    const textColorPicker = document.getElementById('text-color-picker');
    textColorPicker.addEventListener('input', (e) => {
        currentTextColor = e.target.value;
        document.getElementById('text-color-value').textContent = currentTextColor;
        if (selectedTextIndex >= 0) {
            textElements[selectedTextIndex].color = currentTextColor;
            drawCanvas();
        }
    });
    
    // Save button
    document.getElementById('save-btn').addEventListener('click', saveMemeToDB);
    
    // Download button
    document.getElementById('download-btn').addEventListener('click', downloadMeme);
    
    // Canvas mouse events for dragging
    canvas.addEventListener('mousedown', handleMouseDown);
    canvas.addEventListener('mousemove', handleMouseMove);
    canvas.addEventListener('mouseup', handleMouseUp);
    canvas.addEventListener('mouseleave', handleMouseUp);
    
    // Touch events for mobile
    canvas.addEventListener('touchstart', handleTouchStart);
    canvas.addEventListener('touchmove', handleTouchMove);
    canvas.addEventListener('touchend', handleTouchEnd);
}

// Handle image upload
function handleImageUpload(e) {
    const file = e.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (event) => {
            loadImageFromUrl(event.target.result);
            saveToHistory(event.target.result);
        };
        reader.readAsDataURL(file);
    }
}

// Load image from URL
function loadImageFromUrl(url) {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
        currentImage = img;
        // Set canvas size to match image, but limit max size
        const maxWidth = 1200;
        const maxHeight = 800;
        
        let width = img.width;
        let height = img.height;
        
        if (width > maxWidth) {
            height = (height * maxWidth) / width;
            width = maxWidth;
        }
        if (height > maxHeight) {
            width = (width * maxHeight) / height;
            height = maxHeight;
        }
        
        canvas.width = width;
        canvas.height = height;
        drawCanvas();
    };
    img.onerror = () => {
        alert('Failed to load image. Please try another image.');
    };
    img.src = url;
}

// Render gallery
function renderGallery() {
    const galleryGrid = document.getElementById('gallery-grid');
    galleryGrid.innerHTML = '';
    
    galleryImages.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        item.innerHTML = `<img src="${image.url}" alt="${image.name}" loading="lazy">`;
        item.addEventListener('click', () => {
            loadImageFromUrl(image.url);
            saveToHistory(image.url);
        });
        galleryGrid.appendChild(item);
    });
}

// Image history management
function saveToHistory(imageUrl) {
    let history = JSON.parse(localStorage.getItem('memeImageHistory') || '[]');
    
    // Remove if already exists
    history = history.filter(url => url !== imageUrl);
    
    // Add to beginning
    history.unshift(imageUrl);
    
    // Keep only last 12 images
    history = history.slice(0, 12);
    
    localStorage.setItem('memeImageHistory', JSON.stringify(history));
    renderHistory();
}

function loadImageHistory() {
    renderHistory();
}

function renderHistory() {
    const historyGrid = document.getElementById('history-grid');
    const history = JSON.parse(localStorage.getItem('memeImageHistory') || '[]');
    
    historyGrid.innerHTML = '';
    
    history.forEach(imageUrl => {
        const item = document.createElement('div');
        item.className = 'history-item';
        item.innerHTML = `<img src="${imageUrl}" alt="History" loading="lazy">`;
        item.addEventListener('click', () => {
            loadImageFromUrl(imageUrl);
        });
        historyGrid.appendChild(item);
    });
}

// Text management
function addTextElement() {
    const textInput = document.getElementById('text-input');
    const text = textInput.value.trim();
    
    if (!text) {
        alert('Please enter some text');
        return;
    }
    
    if (!currentImage) {
        alert('Please select an image first');
        return;
    }
    
    const textElement = {
        id: Date.now(),
        text: text,
        x: canvas.width / 2,
        y: canvas.height / 2,
        fontSize: currentFontSize,
        color: currentTextColor
    };
    
    textElements.push(textElement);
    textInput.value = '';
    selectedTextIndex = textElements.length - 1;
    updateTextElementsList();
    drawCanvas();
}

function removeTextElement(id) {
    textElements = textElements.filter(el => el.id !== id);
    if (selectedTextIndex >= textElements.length) {
        selectedTextIndex = textElements.length - 1;
    }
    updateTextElementsList();
    drawCanvas();
}

function updateTextElementsList() {
    const list = document.getElementById('text-elements-list');
    list.innerHTML = '';
    
    textElements.forEach((element, index) => {
        const item = document.createElement('div');
        item.className = `text-element-item ${index === selectedTextIndex ? 'active' : ''}`;
        item.innerHTML = `
            <span class="text-preview">${element.text}</span>
            <button class="delete-btn" data-id="${element.id}">Delete</button>
        `;
        
        item.addEventListener('click', (e) => {
            if (e.target.classList.contains('delete-btn')) {
                removeTextElement(parseInt(e.target.dataset.id));
            } else {
                selectedTextIndex = index;
                currentFontSize = element.fontSize;
                currentTextColor = element.color || '#ffffff';
                document.getElementById('font-size-slider').value = currentFontSize;
                document.getElementById('font-size-value').textContent = currentFontSize;
                document.getElementById('text-color-picker').value = currentTextColor;
                document.getElementById('text-color-value').textContent = currentTextColor;
                updateTextElementsList();
            }
        });
        
        list.appendChild(item);
    });
}

// Canvas drawing
function drawCanvas() {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw image if available
    if (currentImage) {
        ctx.drawImage(currentImage, 0, 0, canvas.width, canvas.height);
    } else {
        // Draw placeholder
        ctx.fillStyle = '#f0f0f0';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        ctx.fillStyle = '#999';
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.fillText('Select an image to get started', canvas.width / 2, canvas.height / 2);
    }
    
    // Draw text elements
    textElements.forEach((element, index) => {
        drawText(element, index === selectedTextIndex);
    });
}

function drawText(element, isSelected = false) {
    ctx.save();
    
    // Set font
    ctx.font = `bold ${element.fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    
    // Draw text with custom color fill and black stroke (border)
    ctx.strokeStyle = 'black';
    ctx.fillStyle = element.color || '#ffffff'; // Use element's color or default to white
    ctx.lineWidth = Math.max(3, element.fontSize / 15); // Proportional border width
    
    // Draw stroke (border) first, then fill
    ctx.strokeText(element.text, element.x, element.y);
    ctx.fillText(element.text, element.x, element.y);
    
    // Draw selection indicator
    if (isSelected) {
        const metrics = ctx.measureText(element.text);
        const textWidth = metrics.width;
        const textHeight = element.fontSize;
        
        ctx.strokeStyle = '#667eea';
        ctx.lineWidth = 2;
        ctx.setLineDash([5, 5]);
        ctx.strokeRect(
            element.x - textWidth / 2 - 10,
            element.y - textHeight / 2 - 10,
            textWidth + 20,
            textHeight + 20
        );
        ctx.setLineDash([]);
    }
    
    ctx.restore();
}

// Drag and drop functionality
function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
    };
}

function getTouchPos(e) {
    const rect = canvas.getBoundingClientRect();
    const touch = e.touches[0] || e.changedTouches[0];
    return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
    };
}

function getTextElementAt(x, y) {
    // Check in reverse order (top to bottom)
    for (let i = textElements.length - 1; i >= 0; i--) {
        const element = textElements[i];
        ctx.font = `bold ${element.fontSize}px Arial`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        const metrics = ctx.measureText(element.text);
        const textWidth = metrics.width;
        const textHeight = element.fontSize;
        
        if (x >= element.x - textWidth / 2 &&
            x <= element.x + textWidth / 2 &&
            y >= element.y - textHeight / 2 &&
            y <= element.y + textHeight / 2) {
            return i;
        }
    }
    return -1;
}

function handleMouseDown(e) {
    const pos = getMousePos(e);
    const index = getTextElementAt(pos.x, pos.y);
    
    if (index >= 0) {
        isDragging = true;
        selectedTextIndex = index;
        dragOffset.x = pos.x - textElements[index].x;
        dragOffset.y = pos.y - textElements[index].y;
        canvas.style.cursor = 'grabbing';
        updateTextElementsList();
        drawCanvas();
    }
}

function handleMouseMove(e) {
    if (isDragging && selectedTextIndex >= 0) {
        const pos = getMousePos(e);
        const element = textElements[selectedTextIndex];
        
        // Constrain to canvas bounds
        element.x = Math.max(0, Math.min(canvas.width, pos.x - dragOffset.x));
        element.y = Math.max(0, Math.min(canvas.height, pos.y - dragOffset.y));
        
        drawCanvas();
    } else {
        const pos = getMousePos(e);
        const index = getTextElementAt(pos.x, pos.y);
        canvas.style.cursor = index >= 0 ? 'grab' : 'default';
    }
}

function handleMouseUp() {
    isDragging = false;
    canvas.style.cursor = 'default';
}

function handleTouchStart(e) {
    e.preventDefault();
    const pos = getTouchPos(e);
    const index = getTextElementAt(pos.x, pos.y);
    
    if (index >= 0) {
        isDragging = true;
        selectedTextIndex = index;
        dragOffset.x = pos.x - textElements[index].x;
        dragOffset.y = pos.y - textElements[index].y;
        updateTextElementsList();
        drawCanvas();
    }
}

function handleTouchMove(e) {
    e.preventDefault();
    if (isDragging && selectedTextIndex >= 0) {
        const pos = getTouchPos(e);
        const element = textElements[selectedTextIndex];
        
        element.x = Math.max(0, Math.min(canvas.width, pos.x - dragOffset.x));
        element.y = Math.max(0, Math.min(canvas.height, pos.y - dragOffset.y));
        
        drawCanvas();
    }
}

function handleTouchEnd(e) {
    e.preventDefault();
    isDragging = false;
}

// Save meme to Instant DB
async function saveMemeToDB() {
    if (!currentImage) {
        alert('Please select an image first');
        return;
    }
    
    try {
        if (typeof MemeAPI !== 'undefined') {
            // Convert image to data URL if needed
            const imageUrl = currentImage.src || canvas.toDataURL('image/png');
            
            const memeData = {
                imageUrl: imageUrl,
                textElements: textElements,
                canvasWidth: canvas.width,
                canvasHeight: canvas.height
            };
            
            const savedMeme = await MemeAPI.saveMeme(memeData);
            alert('Meme saved successfully!');
            console.log('Meme saved:', savedMeme);
            return savedMeme;
        } else {
            console.warn('MemeAPI not available');
        }
    } catch (error) {
        console.error('Error saving meme:', error);
        alert('Failed to save meme: ' + error.message);
    }
}

// Download functionality
function downloadMeme() {
    if (!currentImage || textElements.length === 0) {
        alert('Please add an image and at least one text element before downloading.');
        return;
    }
    
    // Create a temporary canvas for download (full resolution)
    const downloadCanvas = document.createElement('canvas');
    const downloadCtx = downloadCanvas.getContext('2d');
    
    // Use original image dimensions or current canvas size
    downloadCanvas.width = currentImage.width || canvas.width;
    downloadCanvas.height = currentImage.height || canvas.height;
    
    // Scale factor
    const scaleX = downloadCanvas.width / canvas.width;
    const scaleY = downloadCanvas.height / canvas.height;
    
    // Draw image
    downloadCtx.drawImage(currentImage, 0, 0, downloadCanvas.width, downloadCanvas.height);
    
    // Draw text elements with scaled positions and sizes
    textElements.forEach(element => {
        downloadCtx.save();
        
        const scaledFontSize = element.fontSize * scaleX;
        downloadCtx.font = `bold ${scaledFontSize}px Arial`;
        downloadCtx.textAlign = 'center';
        downloadCtx.textBaseline = 'middle';
        
        downloadCtx.strokeStyle = 'black';
        downloadCtx.fillStyle = element.color || '#ffffff'; // Use element's color or default to white
        downloadCtx.lineWidth = Math.max(3, scaledFontSize / 15);
        
        const scaledX = element.x * scaleX;
        const scaledY = element.y * scaleY;
        
        downloadCtx.strokeText(element.text, scaledX, scaledY);
        downloadCtx.fillText(element.text, scaledX, scaledY);
        
        downloadCtx.restore();
    });
    
    // Convert to blob and download
    downloadCanvas.toBlob((blob) => {
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `meme-${Date.now()}.png`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        // Auto-save to Instant DB after download
        saveMemeToDB();
    }, 'image/png');
}

