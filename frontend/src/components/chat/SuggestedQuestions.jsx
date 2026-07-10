const SuggestedQuestions = ({
  questions = [
    "What is the leave policy?",
    "How do I apply for leave?",
    "Show company holidays.",
    "Where is the employee handbook?",
    "Who do I contact for IT support?",
  ],
  onSelect,
}) => {
  return (
    <div className="mt-4">
      <h6 className="text-muted mb-3">Suggested Questions</h6>

      <div className="d-flex flex-wrap gap-2">
        {questions.map((question, index) => (
          <button
            key={index}
            className="btn btn-outline-primary btn-sm"
            onClick={() => onSelect(question)}
          >
            {question}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SuggestedQuestions;