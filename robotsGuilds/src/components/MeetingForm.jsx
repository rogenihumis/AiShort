function MeetingForm({ value, onChange, onSubmit, loading }) {
    return (
        <div className="meeting-form">
            <h2 className="meeting-form__title">Текст встречи</h2>

            <textarea
                className="meeting-form__textarea"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="Вставьте расшифровку встречи..."
                rows={10}
            />

            <button className="meeting-form__button" onClick={onSubmit} disabled={loading}>
                {loading ? "Обрабатываем..." : "Обработать встречу"}
            </button>
        </div>
    );
}

export default MeetingForm;
