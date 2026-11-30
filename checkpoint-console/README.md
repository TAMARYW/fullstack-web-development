# Checkpoint Console (React + Express)

## הרצה
פותחים שני טרמינלים:

    cd server
    npm install
    npm run dev      # http://localhost:3001

    cd client
    npm install
    npm run dev      # http://localhost:5173

## API
| Method | Path          | Token | Body                   | Returns |
|--------|---------------|-------|------------------------|---------|
| POST   | /api/login    | no    | { username, password } | { token, operator: { id, name, role } } |
| GET    | /api/status   | yes   |                        | { checkpoint, isOpen, trafficLevel, lastUpdated } |
| GET    | /api/messages | yes   |                        | list of messages |
| POST   | /api/messages | yes   | { text }               | new message |

## Hooks
- useState: מה שמוצג למשתמש (status, messages, theme)
- useRef: ערכים מוסתרים (input, interval ID)
- useContext: operator, token, theme

## Checklist
- [ ] Login שומר operator + token ב-context
- [ ] Status card מציג נתונים ו-Refresh עובד
- [ ] הודעות נטענות מהשרת ואפשר לשלוח חדשות
- [ ] שדה ההודעה uncontrolled (ref) ומתנקה אחרי שליחה
- [ ] החלפת theme מעדכנת את כל הממשק

## Extra
- [ ] Auto-refresh עם setInterval (ה-ID ב-ref)
- [ ] שמירת token + theme ב-localStorage
- [ ] סינון הודעות
