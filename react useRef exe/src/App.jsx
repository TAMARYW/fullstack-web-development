import {
    TextBox1,
    TextBox2,
    ParentApp,
    CounterHistory,
    TimerBoxState,
    TimerBoxRef,
    ClickMe
} from './components/Exercises';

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
                <h3 style={{ margin: '0 0 15px 0', lineHeight: '1.4' }}>
                    תרגיל 1א: ניקוי Input בלחיצה באמצעות useState (Controlled Component)
                </h3>
                <TextBox1 />
            </section>
            <hr />

            <section style={{ marginBottom: '40px' }}>
                <h3 style={{ margin: '0 0 15px 0', lineHeight: '1.4' }}>
                    תרגיל 1ב: ניקוי Input ישירות דרך ה-DOM באמצעות useRef
                </h3>
                <TextBox2 />
            </section>
            <hr />

            <section style={{ marginBottom: '40px' }}>
                <h3 style={{ margin: '0 0 15px 0', lineHeight: '1.4' }}>
                    תרגיל 2: העברת ref מ-Parent ל-Child לגישה ל-Input בבן
                </h3>
                <ParentApp />
            </section>
            <hr />

            <section style={{ marginBottom: '40px' }}>
                <h3 style={{ margin: '0 0 15px 0', lineHeight: '1.4' }}>
                    תרגיל 3: מעקב אחרי ערך קודם (Previous Value) בעזרת useRef ו-useEffect
                </h3>
                <CounterHistory />
            </section>
            <hr />

            <section style={{ marginBottom: '40px' }}>
                <h3 style={{ margin: '0 0 15px 0', lineHeight: '1.4' }}>
                    תרגיל 4: ניהול טיימר ושמירת ה-Interval ID ב-State (גורם לרינדורים מיותרים)
                </h3>
                <TimerBoxState />
            </section>
            <hr />

            <section style={{ marginBottom: '40px' }}>
                <h3 style={{ margin: '0 0 15px 0', lineHeight: '1.4' }}>
                    תרגיל 5: ניהול טיימר ושמירת ה-Interval ID ב-useRef (אופטימלי ללא רינדורים מיותרים)
                </h3>
                <TimerBoxRef />
            </section>
            <hr />

            <section style={{ marginBottom: '40px' }}>
                <h3 style={{ margin: '0 0 15px 0', lineHeight: '1.4' }}>
                    תרגיל 6: ספירת לחיצות שקטה ב-useRef והצגת הסך הכל בלחיצה
                </h3>
                <ClickMe />
            </section>

        </div>
    );
}