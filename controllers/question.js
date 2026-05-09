import axios from "axios";
import he from "he";

function decodeText(text) {
    return he.decode(text);
}

function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function formatQuestions(data) {
    return data.map(q => {
        const correct = decodeText(q.correct_answer);
        const incorrect = q.incorrect_answers.map(decodeText);

        const options = shuffle([...incorrect, correct]);

        return {
            question: decodeText(q.question),
            correct_answer: correct,
            options
        };
    });
}

async function getQuestions(req, res) {
    try {
        const difficulty = req.query.difficulty || "easy";
        const limit = parseInt(req.query.limit) || 5;

        const response = await axios.get(
            `https://opentdb.com/api.php?amount=${limit}&difficulty=${difficulty}&type=multiple&category=18`
        );

        return res.json(formatQuestions(response.data.results));

    } catch (err) {
        console.error(err);
        return res.status(500).json({
            message: "Server error"
        });
    }
}

export { getQuestions };