import React, { useState, useRef, useEffect } from 'react';
import { Camera, Upload, CheckCircle, X, ChevronRight, FileImage, RefreshCw, Aperture } from 'lucide-react';
import { Transaction } from '../types';
import { supabaseService } from '../services/supabaseService';

interface UploadProps {
  transactions: Transaction[];
  onBack: () => void;
}

const UploadScreen: React.FC<UploadProps> = ({ transactions, onBack }) => {
  const [selectedTx, setSelectedTx] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);
  
  // Camera State
  const [isCameraOpen, setIsCameraOpen] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Filter only transactions needing a receipt
  const pendingTransactions = transactions.filter(t => !t.hasTicket);

  // Cleanup camera on unmount
  useEffect(() => {
    return () => {
      stopCamera();
    };
  }, []);

  const startCamera = async () => {
    try {
      setIsCameraOpen(true);
      const stream = await navigator.mediaDevices.getUserMedia({ 
        video: { facingMode: 'environment' }, // Prefer rear camera
        audio: false 
      });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch (err) {
      console.error("Camera access denied:", err);
      alert("Unable to access camera. Please check permissions or use Gallery upload.");
      setIsCameraOpen(false);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setIsCameraOpen(false);
  };

  const capturePhoto = () => {
    if (videoRef.current && canvasRef.current) {
      const video = videoRef.current;
      const canvas = canvasRef.current;
      
      // Set canvas dimensions to match video
      canvas.width = video.videoWidth;
      canvas.height = video.videoHeight;
      
      const context = canvas.getContext('2d');
      if (context) {
        // Draw video frame to canvas
        context.drawImage(video, 0, 0, canvas.width, canvas.height);
        
        // Convert to Blob/File
        canvas.toBlob((blob) => {
          if (blob) {
            const capturedFile = new File([blob], `capture_${Date.now()}.jpg`, { type: "image/jpeg" });
            setFile(capturedFile);
            setPreview(URL.createObjectURL(blob));
            stopCamera();
          }
        }, 'image/jpeg', 0.85); // 85% quality
      }
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setFile(selectedFile);
      setPreview(URL.createObjectURL(selectedFile));
    }
  };

  const handleUpload = async () => {
    if (!file || !selectedTx) return;

    setUploading(true);
    try {
      const { url } = await supabaseService.uploadTicket(file, selectedTx);
      await supabaseService.linkTicketToTransaction(url, selectedTx);
      setSuccess(true);
      setTimeout(() => {
        onBack(); // Go back home after success
      }, 2000);
    } catch (error) {
      console.error('Upload failed', error);
      setUploading(false);
    }
  };

  // --- CAMERA UI OVERLAY ---
  if (isCameraOpen) {
    return (
      <div className="fixed inset-0 z-50 bg-black flex flex-col">
        {/* Camera Header */}
        <div className="flex justify-between items-center p-6 bg-gradient-to-b from-black/50 to-transparent absolute top-0 left-0 right-0 z-10">
            <h3 className="text-white font-heading font-bold tracking-wider">Take Photo</h3>
            <button 
                onClick={stopCamera} 
                className="bg-white/20 backdrop-blur-md p-2 rounded-full text-white hover:bg-white/30"
            >
                <X size={24} />
            </button>
        </div>

        {/* Viewfinder */}
        <div className="flex-1 relative flex items-center justify-center overflow-hidden bg-black">
             <video 
                ref={videoRef} 
                autoPlay 
                playsInline 
                className="w-full h-full object-cover"
             />
             <canvas ref={canvasRef} className="hidden" />
             
             {/* Guide Frame (Visual Aid) */}
             <div className="absolute inset-12 border-2 border-white/30 rounded-3xl pointer-events-none">
                <div className="absolute top-0 left-0 w-4 h-4 border-t-4 border-l-4 border-white rounded-tl-xl"></div>
                <div className="absolute top-0 right-0 w-4 h-4 border-t-4 border-r-4 border-white rounded-tr-xl"></div>
                <div className="absolute bottom-0 left-0 w-4 h-4 border-b-4 border-l-4 border-white rounded-bl-xl"></div>
                <div className="absolute bottom-0 right-0 w-4 h-4 border-b-4 border-r-4 border-white rounded-br-xl"></div>
             </div>
        </div>

        {/* Camera Controls */}
        <div className="h-32 bg-black flex items-center justify-center space-x-10 pb-8 pt-4">
             <button className="text-white/50 hover:text-white transition-colors">
                <FileImage size={24} onClick={() => { stopCamera(); fileInputRef.current?.click(); }} />
             </button>
             
             <button 
                onClick={capturePhoto}
                className="w-20 h-20 rounded-full border-4 border-white flex items-center justify-center group active:scale-95 transition-transform"
             >
                 <div className="w-16 h-16 bg-white rounded-full group-active:bg-gray-200 transition-colors" />
             </button>

             <button className="text-white/50 hover:text-white transition-colors">
                 <RefreshCw size={24} />
             </button>
        </div>
      </div>
    );
  }

  // --- SUCCESS STATE ---
  if (success) {
    return (
      <div className="h-full flex flex-col items-center justify-center p-8 bg-white text-center">
        <div className="w-24 h-24 bg-green-50 rounded-full flex items-center justify-center mb-8 animate-[bounce_1s_infinite]">
          <CheckCircle size={48} className="text-green-500" />
        </div>
        <h2 className="text-3xl font-extrabold text-gray-900 mb-3 font-heading">Submitted!</h2>
        <p className="text-gray-500 font-medium">Your receipt has been successfully linked to the transaction.</p>
      </div>
    );
  }

  // --- MAIN UPLOAD UI ---
  return (
    <div className="p-6 pt-12 min-h-full bg-[#F8F9FA]">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-extrabold text-gray-900 font-heading">Attach Receipt</h1>
        <button onClick={onBack} className="p-2 bg-white rounded-full shadow-sm text-gray-400 hover:text-gray-600 border border-gray-100">
          <X size={24} />
        </button>
      </div>

      <div className="space-y-8">
        {/* Step 1: Select Transaction */}
        <div>
          <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 pl-1">1. Select Transaction</label>
          <div className="space-y-3 max-h-56 overflow-y-auto pr-1 custom-scrollbar">
            {pendingTransactions.length === 0 ? (
               <div className="p-6 bg-white rounded-3xl border border-dashed border-gray-200 text-center text-gray-400 text-sm font-medium">
                 All caught up! No missing receipts. 🎉
               </div>
            ) : pendingTransactions.map(tx => (
              <button
                key={tx.id}
                onClick={() => setSelectedTx(tx.id)}
                className={`group w-full flex items-center justify-between p-4 rounded-2xl border transition-all duration-300 ${
                  selectedTx === tx.id 
                    ? 'border-blue-600 bg-blue-600/5 ring-2 ring-blue-600/20 shadow-md' 
                    : 'bg-white border-transparent shadow-sm hover:border-gray-200'
                }`}
              >
                <div className="text-left">
                  <p className={`font-bold font-heading ${selectedTx === tx.id ? 'text-blue-700' : 'text-gray-900'}`}>{tx.merchantName}</p>
                  <p className="text-xs text-gray-400 font-medium mt-1">${tx.amount.toFixed(2)} • {new Date(tx.date).toLocaleDateString()}</p>
                </div>
                <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    selectedTx === tx.id ? 'border-blue-600 bg-blue-600' : 'border-gray-200 bg-transparent'
                }`}>
                    {selectedTx === tx.id && <div className="w-2.5 h-2.5 bg-white rounded-full" />}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Step 2: Upload Evidence */}
        <div className={`transition-all duration-500 ${selectedTx ? 'opacity-100 translate-y-0' : 'opacity-30 translate-y-4 pointer-events-none'}`}>
          <label className="block text-sm font-bold text-gray-400 uppercase tracking-wider mb-4 pl-1">2. Upload Proof</label>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            accept="image/*" 
            className="hidden" 
            onChange={handleFileChange} 
          />

          {preview ? (
            <div className="relative rounded-3xl overflow-hidden shadow-lg group">
              <img src={preview} alt="Receipt preview" className="w-full h-56 object-cover" />
              <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                <button 
                    onClick={() => { setFile(null); setPreview(null); }}
                    className="bg-white/20 backdrop-blur-md text-white p-3 rounded-full hover:bg-white/30 transition-colors"
                >
                    <X size={24} />
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-4">
              <button 
                onClick={startCamera}
                className="flex flex-col items-center justify-center h-40 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-blue-200 transition-all group"
              >
                <div className="w-12 h-12 bg-blue-50 rounded-2xl flex items-center justify-center text-blue-600 mb-3 group-hover:scale-110 transition-transform">
                    <Camera size={24} />
                </div>
                <span className="text-sm font-bold text-gray-700 font-heading">Camera</span>
              </button>
              <button 
                onClick={() => fileInputRef.current?.click()}
                className="flex flex-col items-center justify-center h-40 bg-white rounded-3xl border border-gray-100 shadow-sm hover:shadow-md hover:border-purple-200 transition-all group"
              >
                 <div className="w-12 h-12 bg-purple-50 rounded-2xl flex items-center justify-center text-purple-600 mb-3 group-hover:scale-110 transition-transform">
                    <FileImage size={24} />
                </div>
                <span className="text-sm font-bold text-gray-700 font-heading">Gallery</span>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Submit Action */}
      <div className="fixed bottom-0 left-0 right-0 p-6 glass-panel border-t border-white/50 max-w-md mx-auto z-50">
        <button
          onClick={handleUpload}
          disabled={!selectedTx || !file || uploading}
          className="w-full bg-[#0B0F19] text-white font-bold py-4 rounded-2xl shadow-xl shadow-gray-900/20 disabled:opacity-50 disabled:shadow-none flex items-center justify-center space-x-3 transition-all active:scale-95"
        >
          {uploading ? (
            <>
              <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
              <span>Processing...</span>
            </>
          ) : (
            <>
              <span>Submit Expense</span>
              <ChevronRight size={20} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

export default UploadScreen;