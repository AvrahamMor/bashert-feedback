// ייבוא ספריות הליבה של React וניהול מצבים (Hooks)
import React, { useState, useEffect } from 'react';
// ייבוא רכיבי הניתוב למעבר בין דפי האפליקציה (לקוח / מנהל)
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// ייבוא רכיבי תרשימים וגרפים גרפיים מספריית Recharts
import { PieChart, Pie, Cell, ResponsiveContainer, LineChart, Line, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
// ייבוא אייקון טעינה מסתובב
import { Loader2 } from 'lucide-react';
// ייבוא תמונת הלוגו של בית העסק
import logo from './assets/logo.png';

// מערך צבעים לשימוש בתרשימים ובגרפים
const COLORS = ['#d4af37', '#1a1a1a', '#4a4a4a', '#8e8e8e'];

// קישור ישיר לדף הביקורות של העסק בגוגל (עבור לקוחות מרוצים)
const GOOGLE_REVIEWS_URL = "https://www.google.com/search?sca_esv=26102ee7b85ee816&authuser=1&biw=402&bih=684&sxsrf=ANbL-n6w7b4vo5--ApxB7i_QQZDT-MgOHA:1772452874863&q=%D7%91%D7%99%D7%A7%D7%95%D7%A8%D7%95%D7%AA+%D7%A2%D7%9C+%D7%91%D7%90%D7%A9%D7%A2%D7%A8%D7%98+%D7%A6%D7%A4%D7%AA&uds=ALYpb_maNyHQLHL0ydCZCaDrUGBX-w8GnUmnjWyNt36DCD_nY8KVGTOU6vHCA4dmbbGJAXNQ9abiTBFGJETZXf_iHhsr-b9BynDHp1lM5HQBI8bx9Pi98l_40FAHv0D-1O-H8_6l9GbxAwn3lIHjMB0WgPiocBc1fBFCozvhR5lBesT0pBan0JiHZkottX-mWwkwLghYVV4eFKqgHw0CpumCoExECnTbua5GYCgoTPUNEdNR9USOLSyCteXiAwDYwkr5BoTx4GIDAtlNX3224Nu6T-RYXzeKmWGWJEcsh_86f3WxaARw4uCirBnTupiUEBZCAG0E1xtgbzcxsO5qKn5kThpGwRX1gE47SNMdyCZGrpCoqzlJL7e5euAU2yM3Ixvs9VrKB8GQ35pcFHt6DFiCBA4-dJw5OMg02GR1DJnhPY_jQWbwVIjCWjp4N9iEGt46zzLPTZKuhXLF2DlFA9RzTV8jg9-r_KayulUtJABg9wYnkN6mllNAcpl0-XteaybBFycYBW0WQUkjgXatUSgFQC4addAv3Q&si=AL3DRZEsmMGCryMMFSHJ3StBhOdZ2-6yYkXd_doETEE1OR-qORDrvfHHAhA8MwBJ8bPbpvEFP7erOXeDrsDSovldQKd1XQ1bVthraUr1g6u8CUzJPCxayH2PKzcf3SaJTqNQxg97htRw4XXOtIfH7Ahn-XqtoJP_ZA%3D%3D&sa=X&ved=2ahUKEwin2vK_lYGTAxWARP4FHTSXKZsQk8gLegQIGhAB&ictx=1#ebo=1";

// כתובת שרת ה-Backend המארח את ממשק ה-API בענן (Render)
const API_BASE_URL = "https://bashert-feedback.onrender.com";

// --- רכיב 1: מסך התחברות למנהל ---
const AdminLogin = ({ onLogin, error }) => {
  // משתנה מצב (state) לשמירת הסיסמה שהמנהל מקליד
  const [password, setPassword] = useState('');
  // משתנה מצב לחיווי האם הבקשה בתהליך טעינה
  const [isLoading, setIsLoading] = useState(false);

  // פונקציה לטיפול בלחיצה על כפתור ההתחברות
  const handleSubmit = async () => {
    // בדיקה שהסיסמה אינה ריקה
    if (!password.trim()) return;
    setIsLoading(true); // הפעלת אנימציית טעינה
    await onLogin(password); // קריאה לפונקציית האימות שהועברה כ-prop
    setIsLoading(false); // סיום מצב הטעינה
  };

  return (
    // מעטפת ראשית שתופסת את כל המסך וממרכזת את הטופס
    <div className="min-h-screen w-screen flex flex-col items-center justify-center bg-[#f4f4f4] p-8" dir="rtl">
      {/* כרטיס טופס ההתחברות */}
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl border border-gray-200 p-8">
        <h2 className="text-3xl font-black text-gray-900 mb-2">כניסת מנהל</h2>
        <p className="text-gray-600 mb-6">הזן את הסיסמה כדי לגשת ל-Admin Dashboard.</p>
        
        {/* שדה קלט להזנת סיסמה */}
        <input
          type="password"
          value={password}
          placeholder="סיסמה"
          className="w-full p-4 rounded-2xl border border-gray-200 mb-4 outline-none focus:ring-2 focus:ring-[#d4af37]"
          onChange={e => setPassword(e.target.value)} // עדכון המצב בכל הקלדה
          onKeyDown={e => e.key === 'Enter' && handleSubmit()} // תמיכה בלחיצה על מקש Enter
        />
        
        {/* הצגת הודעת שגיאה אם הסיסמה שגויה */}
        {error && <div className="text-red-600 font-bold mb-4">{error}</div>}
        
        {/* כפתור התחברות */}
        <button
          onClick={handleSubmit}
          disabled={isLoading}
          className="w-full bg-[#1a1a1a] text-[#d4af37] py-4 rounded-2xl font-black text-lg hover:opacity-90 transition disabled:opacity-50"
        >
          {isLoading ? 'טוען...' : 'התחבר'}
        </button>
      </div>
    </div>
  );
};

// --- רכיב 2: שומר נתיב מנהל (בודק אימות ומציג לוח בקרה או מסך כניסה) ---
const AdminRoute = ({ authenticated, adminPassword, onLogin, onLogout, loginError }) => {
  // אם המשתמש לא מחובר ומאומת - הצג את מסך ההתחברות
  if (!authenticated) return <AdminLogin onLogin={onLogin} error={loginError} />;
  // אם המשתמש מאומת - הצג את לוח הבקרה של המנהל
  return <AdminDashboard adminPassword={adminPassword} onLogout={onLogout} />;
};

// --- רכיב 3: ממשק הלקוח - דירוג חכם וטופס משוב ---
const CustomerView = () => {
  // דירוג הכוכבים שנבחר (1 עד 5)
  const [rating, setRating] = useState(0);
  // האם להציג את טופס המשוב הפנימי (לביקורות נמוכות)
  const [showFeedback, setShowFeedback] = useState(false);
  // האם המשוב כרגע נשלח לשרת
  const [isSending, setIsSending] = useState(false);
  // אובייקט הנתונים שמזין הלקוח בטופס
  const [formData, setFormData] = useState({ name: "", phone: "", issue: "", comment: "" });

  // פונקציית ניתוב ביקורת חכמה: חיובי לגוגל, שלילי להנהלה
  const handleRating = (rate) => {
    setRating(rate); // עדכון מספר הכוכבים
    setTimeout(() => {
      // אם הלקוח דירג 4 או 5 כוכבים - מפנים אותו ישירות לדף גוגל לחזק את המוניטין של העסק
      if (rate >= 4) {
        window.location.href = GOOGLE_REVIEWS_URL;
      } else {
        // אם הדירוג 1-3 כוכבים - פותחים טופס פנימי לטיפול מיידי של ההנהלה במקום ביקורת ציבורית
        setShowFeedback(true);
      }
    }, 500); // השהייה קלה של חצי שניה לאנימציה חלקה
  };

  // פונקציה לשליחת המשוב לשרת
  const handleSubmit = async () => {
    // אימות תקינות: וידוא שהוזן שם ומספר טלפון בעל 10 ספרות לפחות
    if (!formData.name || formData.phone.length < 10) return alert("נא למלא שם וטלפון תקין");
    
    setIsSending(true); // הפעלת מצב שליחה
    try {
      // שליחת בקשת POST לשרת עם נתוני המשוב והדירוג
      const response = await fetch(`${API_BASE_URL}/api/feedbacks`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...formData, rating })
      });

      // אם השליחה הצליחה - איפוס הטופס והודעת תודה
      if (response.ok) {
        alert("תודה! המשוב הועבר להנהלה לטיפול אישי.");
        setShowFeedback(false); 
        setRating(0);
        setFormData({ name: "", phone: "", issue: "", comment: "" });
      } else {
        alert("אופס, הייתה שגיאה בשליחה.");
      }
    } catch {
      alert("חיבור לשרת נכשל.");
    } finally {
      setIsSending(false); // כיבוי מצב שליחה
    }
  };

  return (
    // פריסת מסך מפוצלת: צד מותג כהה וצד טופס אינטראקטיבי
    <div className="min-h-screen w-screen flex flex-col md:flex-row bg-white overflow-x-hidden" dir="rtl">
      
      {/* צד מיתוג יוקרתי בצבע שחור וזהב */}
      <div className="w-full md:w-1/2 bg-[#1a1a1a] flex flex-col items-center justify-center p-8 md:p-12">
        <img src={logo} alt="Logo" className="w-48 md:w-80 lg:w-[450px] mb-4 md:mb-8 drop-shadow-[0_0_30px_rgba(212,175,55,0.3)]" />
        <h1 className="text-4xl md:text-6xl font-serif italic text-[#d4af37]">Bashert</h1>
        <p className="text-[#d4af37] opacity-60 mt-2 tracking-[0.3em] uppercase text-xs md:text-sm">Elite Smokehouse</p>
      </div>

      {/* צד אינטראקציית הלקוח: בחירת כוכבים או מילוי טופס */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 md:p-12 bg-[#fdfbf7]">
        {!showFeedback ? (
          // שלב 1: בחירת דירוג כוכבים
          <div className="w-full max-w-xl text-center space-y-10 py-10">
            <h2 className="text-4xl md:text-7xl font-black text-gray-900 leading-tight">איך היה בבאשערט?</h2>
            <div className="flex justify-center items-center gap-2 md:gap-4 flex-wrap">
              {/* יצירת 5 כפתורי כוכבים בלולאה */}
              {[1, 2, 3, 4, 5].map(s => (
                <button key={s} onClick={() => handleRating(s)} className="text-5xl md:text-8xl transition-all transform hover:scale-125 active:scale-90">
                  {s <= rating ? '⭐' : '☆'}
                </button>
              ))}
            </div>
          </div>
        ) : (
          // שלב 2: טופס משוב פנימי להנהלה (במקרה של חוויה שדורשת שיפור)
          <div className="w-full max-w-xl space-y-6 md:space-y-8">
            <div className="border-r-4 md:border-r-8 border-[#d4af37] pr-4 md:pr-6">
              <h3 className="text-2xl md:text-4xl font-black text-gray-900">נשמח לשמוע מה קרה</h3>
              <p className="text-gray-500 font-bold text-sm md:text-base">אנחנו לוקחים כל משוב ברצינות</p>
            </div>
            
            {/* שדות קלט לשם מלא ומספר טלפון (כולל סינון קלט לאותיות ומספרים בלבד) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
              <input type="text" value={formData.name} placeholder="שם מלא" className="w-full p-4 md:p-6 bg-white rounded-xl shadow-sm ring-1 ring-gray-200 outline-none focus:ring-2 focus:ring-[#d4af37]" 
                onChange={e => setFormData({ ...formData, name: e.target.value.replace(/[0-9]/g, '') })} />
              <input type="tel" value={formData.phone} maxLength="10" placeholder="טלפון" className="w-full p-4 md:p-6 bg-white rounded-xl shadow-sm ring-1 ring-gray-200 outline-none focus:ring-2 focus:ring-[#d4af37]" 
                onChange={e => setFormData({ ...formData, phone: e.target.value.replace(/\D/g, '') })} />
            </div>

            {/* כפתורי בחירת קטגוריית התלונה */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {['שירות', 'אוכל', 'ניקיון', 'אחר'].map(i => (
                <button key={i} onClick={() => setFormData({ ...formData, issue: i })} className={`py-3 md:py-5 rounded-xl font-bold transition-all ${formData.issue === i ? 'bg-black text-[#d4af37]' : 'bg-white text-gray-400 border'}`}>{i}</button>
              ))}
            </div>

            {/* שדה פירוט מורחב של המשוב */}
            <textarea placeholder="ספר לנו קצת יותר..." className="w-full p-4 md:p-6 bg-white rounded-2xl shadow-sm ring-1 ring-gray-200 h-32 md:h-48 resize-none outline-none focus:ring-2 focus:ring-[#d4af37]" 
              onChange={e => setFormData({ ...formData, comment: e.target.value })} />
            
            {/* כפתור שליחת המשוב */}
            <button onClick={handleSubmit} disabled={isSending} className="w-full bg-[#1a1a1a] text-[#d4af37] py-5 md:py-8 rounded-2xl font-black text-xl md:text-2xl shadow-xl flex justify-center items-center gap-3 active:scale-95 transition-all">
              {isSending ? <Loader2 className="animate-spin" /> : "שלח משוב ישיר להנהלה"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

// --- רכיב 4: כרטיס סטטיסטיקה לשימוש חוזר בלוח הבקרה ---
const StatCard = ({ title, value, description, color, cardClass }) => (
  <div className={cardClass}>
    {/* אייקון עגול עם האות הראשונה של הכותרת */}
    <div className={`w-14 h-14 rounded-3xl flex items-center justify-center shadow-lg ${color} text-white text-xl font-black`}>{title.charAt(0)}</div>
    <div>
      <p className="text-xs uppercase tracking-[0.3em] opacity-60">{title}</p>
      <h2 className="text-3xl font-black mt-2">{value}</h2>
      {description && <p className="mt-2 text-sm opacity-60">{description}</p>}
    </div>
  </div>
);

// --- רכיב 5: לוח הבקרה הניהולי (Dashboard) ---
const AdminDashboard = ({ adminPassword, onLogout }) => {
  // משתנה מצב לנתוני הסטטיסטיקות והמשובים המתקבלים מהשרת
  const [data, setData] = useState(null);
  // משתנה מצב להודעות שגיאה
  const [error, setError] = useState(null);
  // משתנה מצב לחיווי רענון פעיל
  const [isRefreshing, setIsRefreshing] = useState(false);
  // משתנה מצב לערכת נושא: מצב כהה (dark) או בהיר (light)
  const [theme, setTheme] = useState('dark');
  // מזהה המשוב שנמצא כרגע בתהליך מחיקה
  const [deletingId, setDeletingId] = useState(null);

  // בדיקה האם המצב הכהה פעיל
  const isDark = theme === 'dark';
  // הגדרת סגנונות עיצוב מותאמים לפי מצב בהיר/כהה
  const themeStyles = {
    root: isDark ? 'bg-[#0b0b0f] text-white' : 'bg-slate-100 text-slate-950',
    header: isDark ? 'bg-slate-950/95 border-white/10 text-white' : 'bg-white/95 border-slate-200 text-slate-950',
    panel: isDark ? 'bg-slate-950/90 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-950',
    panelAlt: isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-950',
    card: isDark ? 'bg-slate-950/90 border-white/10 text-white' : 'bg-white border-slate-200 text-slate-950',
    muted: isDark ? 'text-slate-400' : 'text-slate-500',
    infoBox: isDark ? 'bg-white/5 border-white/10 text-white' : 'bg-slate-50 border-slate-200 text-slate-950',
    iconButton: isDark ? 'bg-white text-slate-950 hover:bg-slate-200' : 'bg-slate-950 text-white hover:bg-slate-900'
  };

  // מחלקות CSS לכרטיסים ולפנלים
  const statCardClass = `${themeStyles.card} p-5 rounded-3xl shadow-2xl border flex flex-col gap-4 hover:shadow-slate-800 transition-shadow`;
  const panelClass = `${themeStyles.panel} rounded-[32px] shadow-2xl p-6`;
  const panelAltClass = `${themeStyles.panelAlt} rounded-[32px] shadow-2xl p-6`;
  const infoBoxClass = `${themeStyles.infoBox} rounded-3xl p-5 backdrop-blur-sm border flex flex-col gap-3`;

  // פונקציה לשליפת הנתונים העדכניים מהשרת
  const fetchStats = async () => {
    if (!adminPassword) return; // לא שולפים ללא סיסמה
    try {
      setIsRefreshing(true); // סימון תחילת רענון
      // פנייה ל-API עם סיסמת המנהל בכותרת האבטחה
      const response = await fetch(`${API_BASE_URL}/api/admin/stats`, {
        headers: { 'x-admin-password': adminPassword }
      });

      // אם השרת החזיר שגיאה (למשל סיסמה שגויה)
      if (!response.ok) {
        const body = await response.json().catch(() => ({}));
        throw new Error(body?.message || 'Unauthorized');
      }

      // קבלת הנתונים ועדכון ה-state
      const payload = await response.json();
      setData(payload);
      setError(null);
    } catch (err) {
      setError(err.message); // שמירת הודעת השגיאה
    } finally {
      setIsRefreshing(false); // סיום הרענון
    }
  };

  // פונקציה למחיקת משוב ספציפי
  const deleteFeedback = async (feedbackId) => {
    // בקשת אישור מהמשתמש לפני המחיקה
    if (!window.confirm('אתה בטוח שברצונך למחוק משוב זה?')) return;

    setDeletingId(feedbackId); // שמירת ה-ID שנמחק
    try {
      // שליחת בקשת מחיקה לשרת
      const response = await fetch(`${API_BASE_URL}/api/admin/feedback/${feedbackId}`, {
        method: 'DELETE',
        headers: { 'x-admin-password': adminPassword }
      });

      if (!response.ok) throw new Error('Failed to delete feedback');
      await fetchStats(); // רענון הנתונים בלוח הבקרה מיד לאחר המחיקה
    } catch (err) {
      alert('שגיאה בעת מחיקת המשוב: ' + err.message);
    } finally {
      setDeletingId(null);
    }
  };

  // הפעלת שליפת נתונים ראשונית והגדרת טיימר לרענון אוטומטי כל 5 שניות
  useEffect(() => {
    if (!adminPassword) return setError('Unauthorized');
    fetchStats(); // שליפה ראשונה מיד עם עליית הרכיב
    const interval = setInterval(fetchStats, 5000); // רענון מחזורי כל 5 שניות
    return () => clearInterval(interval); // ניקוי הטיימר כשהרכיב נסגר
  }, [adminPassword]);

  // מצבי ביניים: הודעת שגיאה או מסך טעינה
  if (error) return <div className="h-screen w-screen flex items-center justify-center bg-red-50 text-red-600 font-bold">שגיאה בחיבור לשרת: {error}</div>;
  if (!data) return <div className="h-screen w-screen flex items-center justify-center bg-[#1a1a1a] text-[#d4af37] text-2xl animate-pulse font-black italic">טוען נתונים...</div>;

  // עיבוד נתונים והכנה לתרשימים
  // המרת נתוני הקטגוריות למבנה מתאים לתרשים עוגה
  const issueData = Object.entries(data.stats.issues).map(([name, value]) => ({ name, value }));
  // חישוב כמות הביקורות עבור כל מספר כוכבים (1 עד 5) לתרשים עמודות
  const ratingData = [1, 2, 3, 4, 5].map(rate => ({ rating: `${rate}★`, count: data.feedbacks.filter(f => f.rating === rate).length }));
  // לקיחת 12 המשובים האחרונים והיפוכם להצגת מגמת הדירוגים לאורך זמן
  const trendData = [...data.feedbacks].slice(0, 12).reverse().map((f, index) => ({ label: f.date.split(',')[0], rating: f.rating, index: index + 1 }));
  // חישוב אחוז המשובים החיוביים (דירוג 4 או 5)
  const positivePercent = data.stats.total ? Math.round((data.feedbacks.filter(f => f.rating >= 4).length / data.stats.total) * 100) : 0;
  // איתור הנושא שבו נרשמו הכי הרבה תלונות
  const bestIssue = issueData.reduce((best, curr) => (curr.value > best.value ? curr : best), { name: 'אף אחד', value: 0 });

  return (
    <div className={`min-h-screen w-full ${themeStyles.root} flex flex-col overflow-x-hidden transition-colors duration-500`} dir="rtl">
      
      {/* סרגל עליון מקובע (Sticky Header) */}
      <header className={`w-full ${themeStyles.header} backdrop-blur-xl border-b p-4 md:p-6 flex flex-col md:flex-row justify-between items-center gap-4 px-4 sm:px-6 md:px-12 sticky top-0 z-50`}>
        <div className="flex items-center gap-4">
          <img src={logo} alt="Logo" className="w-14 md:w-20" />
          <div>
            <h1 className="text-2xl md:text-4xl font-black tracking-tight">Bashert Admin</h1>
            <p className={`text-sm mt-1 ${themeStyles.muted}`}>לוח בקרה מרכזי הכולל עדכון חי של נתוני משובים</p>
          </div>
        </div>

        {/* כפתורי פעולה: רענון ידני, החלפת עיצוב והתנתקות */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <button onClick={fetchStats} className="px-5 py-3 bg-[#d4af37] text-slate-950 rounded-2xl font-bold uppercase tracking-[0.18em] hover:bg-[#c19f31] transition">
            {isRefreshing ? 'מרענן...' : 'רענון נתונים'}
          </button>
          <button onClick={() => setTheme(isDark ? 'light' : 'dark')} className={`px-5 py-3 rounded-2xl font-bold uppercase tracking-[0.18em] transition ${themeStyles.iconButton}`}>
            {isDark ? '☀️ Light' : '🌑 Dark'}
          </button>
          <button onClick={onLogout} className="px-5 py-3 rounded-2xl font-semibold border border-white/10 bg-slate-900/90 text-white hover:bg-slate-800 transition">
            יציאה
          </button>
        </div>
      </header>

      {/* גוף לוח הבקרה */}
      <main className="w-full max-w-[1600px] mx-auto p-4 md:p-8 space-y-8">
        
        {/* שורת 4 כרטיסי סטטיסטיקה מובילים */}
        <section className="grid grid-cols-1 lg:grid-cols-4 gap-4">
          <StatCard cardClass={statCardClass} title="משובים" value={data.stats.total} description="סה״כ משובים" color="bg-gradient-to-br from-sky-500 to-indigo-600" />
          <StatCard cardClass={statCardClass} title="דירוג ממוצע" value={data.stats.avgRating} description="מבוסס על נתונים חיים" color="bg-gradient-to-br from-amber-500 to-orange-600" />
          <StatCard cardClass={statCardClass} title="חיוביות" value={`${positivePercent}%`} description="משובים 4-5 כוכבים" color="bg-gradient-to-br from-emerald-500 to-teal-600" />
          <StatCard cardClass={statCardClass} title="קטגוריה מובילה" value={bestIssue.name} description={`${bestIssue.value} משובים`} color="bg-gradient-to-br from-violet-500 to-fuchsia-600" />
        </section>

        {/* שורת תרשימים: תרשים עוגה (נושאים) ותרשים עמודות (התפלגות כוכבים) */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className={panelClass}>
            <div className="flex items-center justify-between gap-4 mb-6">
              <div>
                <p className={`text-sm uppercase tracking-[0.3em] ${themeStyles.muted}`}>חלוקת נושאים</p>
                <h2 className="text-3xl font-black mt-2">איפה צריך לפעול עכשיו?</h2>
              </div>
              <span className={`text-sm ${themeStyles.muted}`}>מתעדכן בכל 5 שניות</span>
            </div>
            <div className="h-[260px] md:h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={issueData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={108} paddingAngle={4}>
                    {issueData.map((entry, index) => (
                      <Cell key={`cell-${entry.name}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} משובים`, 'נושא']} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={panelClass}>
            <div className="mb-6">
              <p className={`text-sm uppercase tracking-[0.3em] ${themeStyles.muted}`}>חלוקת דירוגים</p>
              <h2 className="text-3xl font-black mt-2">כמות לפי דירוג</h2>
            </div>
            <div className="h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ratingData} margin={{ top: 10, right: 0, left: -15, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(148,163,184,0.16)'} />
                  <XAxis dataKey="rating" tick={{ fill: isDark ? '#cbd5e1' : '#4b5563', fontSize: 13 }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fill: isDark ? '#cbd5e1' : '#4b5563', fontSize: 13 }} axisLine={false} tickLine={false} />
                  <Tooltip cursor={{ fill: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(15,23,42,0.05)' }} formatter={(value) => [`${value} משובים`, 'כמות']} />
                  <Bar dataKey="count" fill="#d4af37" radius={[12, 12, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        {/* שורת גרף מגמת דירוגים וכרטיסי תקציר מהיר */}
        <section className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
          <div className={panelClass}>
            <div className="mb-6 flex items-center justify-between gap-4">
              <div>
                <p className={`text-sm uppercase tracking-[0.3em] ${themeStyles.muted}`}>מגמת דירוגים</p>
                <h2 className="text-3xl font-black mt-2">דירוגים אחרונים</h2>
              </div>
              <span className={`text-sm ${themeStyles.muted}`}>עדכונים חמים</span>
            </div>
            <div className="h-[260px] md:h-[320px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={trendData} margin={{ top: 10, right: 20, left: 0, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="4 4" stroke={isDark ? 'rgba(255,255,255,0.08)' : 'rgba(148,163,184,0.18)'} />
                  <XAxis dataKey="label" tick={{ fill: isDark ? '#cbd5e1' : '#4b5563', fontSize: 12 }} axisLine={false} tickLine={false} interval={0} />
                  <YAxis domain={[1, 5]} tick={{ fill: isDark ? '#cbd5e1' : '#4b5563', fontSize: 13 }} axisLine={false} tickLine={false} />
                  <Tooltip formatter={(value) => [`${value}★`, 'דירוג']} />
                  <Line type="monotone" dataKey="rating" stroke="#d4af37" strokeWidth={4} dot={{ fill: '#d4af37' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className={panelClass}>
            <p className={`text-sm uppercase tracking-[0.3em] ${themeStyles.muted}`}>מה חדש?</p>
            <h2 className="text-3xl font-black mt-2">סיכום מהיר</h2>
            <div className="mt-8 space-y-4">
              <div className={infoBoxClass}>
                <p className={themeStyles.muted}>משובים חיוביים</p>
                <p className="text-4xl font-black text-[#d4af37]">{positivePercent}%</p>
              </div>
              <div className={infoBoxClass}>
                <p className={themeStyles.muted}>הקטגוריה המובילה</p>
                <p className="text-2xl font-black">{bestIssue.name}</p>
              </div>
              <div className={infoBoxClass}>
                <p className={themeStyles.muted}>עדכון אחרון</p>
                <p className="text-2xl font-black">{data.feedbacks[0]?.date || 'אין נתונים'}</p>
              </div>
            </div>
          </div>
        </section>

        {/* רשימת כרטיסי המשובים המלאה כולל אפשרות מחיקה למשובים שליליים */}
        <section className={panelAltClass}>
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 mb-6">
            <div>
              <p className={`text-sm uppercase tracking-[0.3em] ${themeStyles.muted}`}>ביקורות אחרונות</p>
              <h2 className="text-3xl font-black mt-2">סקירה מהירה של נתונים חיים</h2>
            </div>
            <p className={themeStyles.muted}>הנתונים מתעדכנים אוטומטית ברקע.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {/* מעבר על מערך המשובים ויצירת כרטיס עבור כל משוב */}
            {data.feedbacks.map(f => (
              <div key={f.id} className={`${themeStyles.panel} rounded-3xl p-5 shadow-lg relative group`}>
                <div className="flex justify-between items-start gap-3 mb-4">
                  <div>
                    <p className={`text-xs uppercase tracking-[0.3em] ${themeStyles.muted}`}>{f.issue}</p>
                    <h3 className="text-xl font-black mt-2">{f.name}</h3>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-2 rounded-2xl bg-[#d4af37]/15 text-[#d4af37] font-bold text-sm">{f.rating}★</span>
                    {/* כפתור מחיקת משוב - מוצג עבור משובים בעלי דירוג 2 כוכבים ומטה */}
                    {f.rating <= 2 && (
                      <button
                        onClick={() => deleteFeedback(f.id)}
                        disabled={deletingId === f.id}
                        className="opacity-0 group-hover:opacity-100 transition-opacity px-2 py-1 rounded-lg bg-red-500/20 text-red-500 hover:bg-red-500/40 font-bold text-xs"
                        title="מחק משוב"
                      >
                        {deletingId === f.id ? '🗑️ מוחק...' : '🗑️'}
                      </button>
                    )}
                  </div>
                </div>
                <p className={`text-sm leading-relaxed mb-4 min-h-[84px] ${isDark ? 'text-slate-300' : 'text-slate-700'}`}>{f.comment}</p>
                <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] opacity-60">
                  <span>{f.phone}</span>
                  <span>{f.date.split(',')[0]}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};

// --- רכיב 6: הרכיב הראשי של האפליקציה (ניהול ניתוב ואימות) ---
export default function App() {
  // משתנה מצב שמציין האם המנהל מחובר בהצלחה
  const [adminAuthenticated, setAdminAuthenticated] = useState(false);
  // משתנה מצב לשמירת סיסמת המנהל לצורך בקשות מאובטחות ל-API
  const [adminPassword, setAdminPassword] = useState('');
  // משתנה מצב לשמירת שגיאת התחברות
  const [loginError, setLoginError] = useState(null);

  // טעינת אימות שמור מ-sessionStorage בעת פתיחה או רענון של הדף
  useEffect(() => {
    const savedAuth = sessionStorage.getItem('admin-authenticated');
    const savedPassword = sessionStorage.getItem('admin-password');
    if (savedAuth === 'true' && savedPassword) {
      setAdminAuthenticated(true);
      setAdminPassword(savedPassword);
    }
  }, []);

  // פונקציה לביצוע התחברות של מנהל מול השרת
  const handleAdminLogin = async (password) => {
    setLoginError(null); // איפוס שגיאות קודמות
    try {
      // שליחת בקשת התחברות לשרת לבדיקת הסיסמה
      const response = await fetch(`${API_BASE_URL}/api/admin/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password })
      });

      const body = await response.json();
      if (!response.ok) throw new Error(body?.message || 'סיסמה שגויה');

      // אם הסיסמה נכונה, נעדכן את ה-State ואת ה-sessionStorage
      setAdminAuthenticated(true);
      setAdminPassword(password);
      sessionStorage.setItem('admin-authenticated', 'true');
      sessionStorage.setItem('admin-password', password);
    } catch (err) {
      setLoginError(err.message || 'שגיאה בהתחברות');
    }
  };

  // פונקציה להתנתקות המנהל ומחיקת הנתונים מזיכרון הדפדפן
  const handleAdminLogout = () => {
    setAdminAuthenticated(false);
    setAdminPassword('');
    setLoginError(null);
    sessionStorage.removeItem('admin-authenticated');
    sessionStorage.removeItem('admin-password');
  };

  return (
    // הגדרת מערכת הניתוב (Router): מציגה רכיב שונה לפי ה-URL בדפדפן
    <Router>
      <Routes>
        {/* נתיב ראשי (/) - דף הלקוח לדירוג ומשוב */}
        <Route path="/" element={<CustomerView />} />
        {/* נתיב מנהל (/admin) - דף מוגן לניהול וסטטיסטיקות */}
        <Route
          path="/admin"
          element={
            <AdminRoute
              authenticated={adminAuthenticated}
              adminPassword={adminPassword}
              onLogin={handleAdminLogin}
              onLogout={handleAdminLogout}
              loginError={loginError}
            />
          }
        />
      </Routes>
    </Router>
  );
}
