import TasksList from "./TasksList";

function SummaryResult({ result }) {
    return (
        <div className="summary-result">
            <div className="summary-card">
                <h2 className="summary-card__title">Краткое резюме</h2>
                <p className="summary-card__text">{result.summary}</p>
            </div>
            
            
            <TasksList tasks={result.tasks} />
        </div>
    );
}

export default SummaryResult;
