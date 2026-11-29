import PropDrillingDemo from './components/PropDrillingDemo';
import ContextDemo from './components/ContextDemo';

export default function App() {
    return (
        <div style={{ 
            padding: '20px', 
            fontFamily: 'sans-serif', 
            maxWidth: '700px', 
            margin: '0 auto',
            direction: 'rtl',
            lineHeight: '1.5'
        }}>
            
            <section style={{ marginBottom: '40px' }}>
                <h2 style={{ color: '#d9534f', lineHeight: '1.3' }}>
                    מצב 1: העברת נתונים באמצעות Props (Prop Drilling)
                </h2>
                <p>שימי לב ש-UserProfile חייבת לקבל name ב-props ולהעביר אותו הלאה.</p>
                <PropDrillingDemo />
            </section>

            <hr style={{ margin: '30px 0' }} />

            <section style={{ marginBottom: '40px' }}>
                <h2 style={{ color: '#5cb85c', lineHeight: '1.3' }}>
                    מצב 2: העברת נתונים באמצעות useContext (ללא Prop Drilling)
                </h2>
                <p>שימי לב ש-UserProfile נקייה מ-props, ורק הקומפוננטות שזקוקות לשם מושכות אותו ישירות מ-Context.</p>
                <ContextDemo />
            </section>

        </div>
    );
}