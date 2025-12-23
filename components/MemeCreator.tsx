'use client';

import { useState, useRef, useEffect } from 'react';
import { useAuth, db } from '@/lib/db';
import { useRouter } from 'next/navigation';

interface TextElement {
  id: number;
  text: string;
  x: number;
  y: number;
  fontSize: number;
  color: string;
}

const defaultGalleryImages = [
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

export default function MemeCreator() {
  const { user } = useAuth();
  const router = useRouter();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [currentImage, setCurrentImage] = useState<HTMLImageElement | null>(null);
  const [textElements, setTextElements] = useState<TextElement[]>([]);
  const [selectedTextIndex, setSelectedTextIndex] = useState<number>(-1);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [currentFontSize, setCurrentFontSize] = useState(40);
  const [currentTextColor, setCurrentTextColor] = useState('#ffffff');
  const [textInput, setTextInput] = useState('');
  const [title, setTitle] = useState('');
  const [isPosting, setIsPosting] = useState(false);
  const [canvasSize, setCanvasSize] = useState({ width: 800, height: 600 });

  useEffect(() => {
    if (canvasRef.current) {
      canvasRef.current.width = canvasSize.width;
      canvasRef.current.height = canvasSize.height;
      drawCanvas();
    }
  }, [currentImage, textElements, selectedTextIndex, canvasSize]);

  const drawCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    if (currentImage) {
      ctx.drawImage(currentImage, 0, 0, canvas.width, canvas.height);
    } else {
      ctx.fillStyle = '#f0f0f0';
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = '#999';
      ctx.font = '24px Arial';
      ctx.textAlign = 'center';
      ctx.fillText('Select an image to get started', canvas.width / 2, canvas.height / 2);
    }

    textElements.forEach((element, index) => {
      drawText(ctx, element, index === selectedTextIndex);
    });
  };

  const drawText = (ctx: CanvasRenderingContext2D, element: TextElement, isSelected: boolean) => {
    ctx.save();
    ctx.font = `bold ${element.fontSize}px Arial`;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.strokeStyle = 'black';
    ctx.fillStyle = element.color;
    ctx.lineWidth = Math.max(3, element.fontSize / 15);
    ctx.strokeText(element.text, element.x, element.y);
    ctx.fillText(element.text, element.x, element.y);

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
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && file.type.startsWith('image/')) {
      const reader = new FileReader();
      reader.onload = (event) => {
        loadImageFromUrl(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const loadImageFromUrl = (url: string) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      setCurrentImage(img);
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
      setCanvasSize({ width, height });
    };
    img.onerror = () => {
      alert('Failed to load image. Please try another image.');
    };
    img.src = url;
  };

  const addTextElement = () => {
    if (!textInput.trim()) {
      alert('Please enter some text');
      return;
    }
    if (!currentImage) {
      alert('Please select an image first');
      return;
    }

    const newElement: TextElement = {
      id: Date.now(),
      text: textInput,
      x: canvasSize.width / 2,
      y: canvasSize.height / 2,
      fontSize: currentFontSize,
      color: currentTextColor,
    };

    setTextElements([...textElements, newElement]);
    setTextInput('');
    setSelectedTextIndex(textElements.length);
  };

  const removeTextElement = (id: number) => {
    const newElements = textElements.filter(el => el.id !== id);
    setTextElements(newElements);
    if (selectedTextIndex >= newElements.length) {
      setSelectedTextIndex(newElements.length - 1);
    }
  };

  const getMousePos = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const getTextElementAt = (x: number, y: number): number => {
    const canvas = canvasRef.current;
    if (!canvas) return -1;
    const ctx = canvas.getContext('2d');
    if (!ctx) return -1;

    for (let i = textElements.length - 1; i >= 0; i--) {
      const element = textElements[i];
      ctx.font = `bold ${element.fontSize}px Arial`;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const metrics = ctx.measureText(element.text);
      const textWidth = metrics.width;
      const textHeight = element.fontSize;

      if (
        x >= element.x - textWidth / 2 &&
        x <= element.x + textWidth / 2 &&
        y >= element.y - textHeight / 2 &&
        y <= element.y + textHeight / 2
      ) {
        return i;
      }
    }
    return -1;
  };

  const handleMouseDown = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const pos = getMousePos(e);
    const index = getTextElementAt(pos.x, pos.y);

    if (index >= 0) {
      setIsDragging(true);
      setSelectedTextIndex(index);
      setDragOffset({
        x: pos.x - textElements[index].x,
        y: pos.y - textElements[index].y,
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLCanvasElement>) => {
    if (isDragging && selectedTextIndex >= 0) {
      const pos = getMousePos(e);
      const newElements = [...textElements];
      newElements[selectedTextIndex] = {
        ...newElements[selectedTextIndex],
        x: Math.max(0, Math.min(canvasSize.width, pos.x - dragOffset.x)),
        y: Math.max(0, Math.min(canvasSize.height, pos.y - dragOffset.y)),
      };
      setTextElements(newElements);
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handlePostMeme = async () => {
    if (!currentImage || textElements.length === 0) {
      alert('Please add an image and at least one text element before posting.');
      return;
    }

    if (!user) {
      alert('Please sign in to post memes.');
      return;
    }

    setIsPosting(true);
    try {
      const canvas = canvasRef.current;
      if (!canvas) return;

      const imageUrl = canvas.toDataURL('image/png');

      await db.transact([
        (db.tx.memes as any).insert({
          imageUrl,
          textElements,
          canvasWidth: canvasSize.width,
          canvasHeight: canvasSize.height,
          title: title || undefined,
          userId: user.id,
          upvotes: 0,
          createdAt: Date.now(),
          updatedAt: Date.now(),
        }),
      ]);

      alert('Meme posted successfully!');
      router.push('/');
    } catch (error) {
      console.error('Error posting meme:', error);
      alert('Failed to post meme. Please try again.');
    } finally {
      setIsPosting(false);
    }
  };

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '350px 1fr',
      gap: '20px',
      backgroundColor: 'white',
      borderRadius: '15px',
      padding: '20px',
      boxShadow: '0 10px 40px rgba(0,0,0,0.1)',
    }}>
      <div style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '25px',
        overflowY: 'auto',
        maxHeight: 'calc(100vh - 150px)',
      }}>
        {/* Image Selection */}
        <section>
          <h2 style={{ fontSize: '1.3rem', marginBottom: '15px' }}>Select Image</h2>
          <div style={{ marginBottom: '20px' }}>
            <label
              style={{
                display: 'inline-block',
                padding: '12px 24px',
                background: '#667eea',
                color: 'white',
                borderRadius: '8px',
                cursor: 'pointer',
                textAlign: 'center',
                fontWeight: '600',
                width: '100%',
              }}
            >
              Upload Image
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                style={{ display: 'none' }}
              />
            </label>
          </div>

          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: '10px' }}>Template Gallery</h3>
            <div style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(3, 1fr)',
              gap: '8px',
            }}>
              {defaultGalleryImages.map((image, index) => (
                <div
                  key={index}
                  onClick={() => loadImageFromUrl(image.url)}
                  style={{
                    aspectRatio: '1',
                    borderRadius: '4px',
                    overflow: 'hidden',
                    cursor: 'pointer',
                    border: '2px solid #e0e0e0',
                  }}
                >
                  <img
                    src={image.url}
                    alt={image.name}
                    style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Text Controls */}
        <section>
          <h2 style={{ fontSize: '1.3rem', marginBottom: '15px' }}>Text Controls</h2>
          
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              value={textInput}
              onChange={(e) => setTextInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTextElement()}
              placeholder="Enter text here..."
              style={{
                width: '100%',
                padding: '10px',
                border: '1px solid #ddd',
                borderRadius: '6px',
                marginBottom: '10px',
              }}
            />
            <button
              onClick={addTextElement}
              style={{
                width: '100%',
                padding: '10px',
                background: '#667eea',
                color: 'white',
                borderRadius: '6px',
                fontWeight: '600',
              }}
            >
              Add Text
            </button>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>
              Font Size: {currentFontSize}px
              <input
                type="range"
                min="20"
                max="100"
                value={currentFontSize}
                onChange={(e) => {
                  const size = parseInt(e.target.value);
                  setCurrentFontSize(size);
                  if (selectedTextIndex >= 0) {
                    const newElements = [...textElements];
                    newElements[selectedTextIndex].fontSize = size;
                    setTextElements(newElements);
                  }
                }}
                style={{ width: '100%', marginTop: '5px' }}
              />
            </label>
          </div>

          <div style={{ marginBottom: '15px' }}>
            <label>
              Text Color:
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginTop: '5px' }}>
                <input
                  type="color"
                  value={currentTextColor}
                  onChange={(e) => {
                    setCurrentTextColor(e.target.value);
                    if (selectedTextIndex >= 0) {
                      const newElements = [...textElements];
                      newElements[selectedTextIndex].color = e.target.value;
                      setTextElements(newElements);
                    }
                  }}
                  style={{ width: '50px', height: '40px' }}
                />
                <span>{currentTextColor}</span>
              </div>
            </label>
          </div>

          <div>
            <h3 style={{ fontSize: '1rem', marginBottom: '10px' }}>Text Elements</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {textElements.map((element, index) => (
                <div
                  key={element.id}
                  onClick={() => {
                    setSelectedTextIndex(index);
                    setCurrentFontSize(element.fontSize);
                    setCurrentTextColor(element.color);
                  }}
                  style={{
                    padding: '8px',
                    backgroundColor: index === selectedTextIndex ? '#e0e7ff' : '#f5f5f5',
                    borderRadius: '4px',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    cursor: 'pointer',
                  }}
                >
                  <span>{element.text}</span>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      removeTextElement(element.id);
                    }}
                    style={{
                      padding: '4px 8px',
                      background: '#ef4444',
                      color: 'white',
                      borderRadius: '4px',
                      fontSize: '12px',
                    }}
                  >
                    Delete
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Post Meme */}
        <section>
          <div style={{ marginBottom: '15px' }}>
            <label>
              Meme Title (optional):
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Give your meme a title..."
                style={{
                  width: '100%',
                  padding: '10px',
                  border: '1px solid #ddd',
                  borderRadius: '6px',
                  marginTop: '5px',
                }}
              />
            </label>
          </div>
          <button
            onClick={handlePostMeme}
            disabled={!currentImage || textElements.length === 0 || isPosting}
            style={{
              width: '100%',
              padding: '12px',
              background: isPosting ? '#9ca3af' : '#10b981',
              color: 'white',
              borderRadius: '6px',
              fontWeight: '600',
              cursor: isPosting ? 'not-allowed' : 'pointer',
            }}
          >
            {isPosting ? 'Posting...' : 'Post Meme'}
          </button>
        </section>
      </div>

      {/* Canvas Area */}
      <div style={{
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#f5f5f5',
        borderRadius: '8px',
        padding: '20px',
      }}>
        <canvas
          ref={canvasRef}
          onMouseDown={handleMouseDown}
          onMouseMove={handleMouseMove}
          onMouseUp={handleMouseUp}
          onMouseLeave={handleMouseUp}
          style={{
            maxWidth: '100%',
            maxHeight: 'calc(100vh - 200px)',
            border: '2px solid #ddd',
            borderRadius: '8px',
            cursor: isDragging ? 'grabbing' : 'default',
          }}
        />
      </div>
    </div>
  );
}

