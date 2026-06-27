import React, { useEffect } from 'react';
import { X, ExternalLink } from 'lucide-react';
import './QuickViewModal.css';

const QuickViewModal = ({ app, onClose }) => {
  // Prevent body scrolling when modal is open
  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  if (!app) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={e => e.stopPropagation()}>
        <button className="modal-close-btn" onClick={onClose} aria-label="닫기">
          <X size={24} />
        </button>
        
        <div className="modal-header">
          <div className="modal-app-icon" style={{ backgroundColor: app.iconBg }}>
            {app.icon}
          </div>
          <div className="modal-title-area">
            <h2>{app.title}</h2>
            <span className="modal-category">{app.categoryLabel}</span>
          </div>
        </div>
        
        <div className="modal-body">
          <p>{app.description}</p>
          <div className="modal-features">
            <h4>주요 기능</h4>
            <ul>
              {app.features && app.features.map((feature, idx) => (
                <li key={idx}>✨ {feature}</li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="modal-footer">
          <button className="btn-launch">
            <span>시작하기</span>
            <ExternalLink size={18} />
          </button>
        </div>
      </div>
    </div>
  );
};

export default QuickViewModal;
