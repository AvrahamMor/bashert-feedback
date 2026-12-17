// ייבוא מודול StrictMode מ-React שעוזר לזהות בעיות ושיטות עבודה מיושנות בזמן פיתוח
import { StrictMode } from 'react';
// ייבוא פונקציית createRoot מ-react-dom/client האחראית על רינדור רכיבי React לתוך ה-DOM של הדפדפן
import { createRoot } from 'react-dom/client';
// ייבוא קובץ העיצוב הגלובלי (כולל Tailwind CSS)
import './index.css';
// ייבוא רכיב העל הראשי של האפליקציה (App)
import App from './App.jsx';

// איתור אלמנט ה-HTML שנקרא 'root' ורינדור כל אפליקציית ה-React לתוכו תחת StrictMode
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
