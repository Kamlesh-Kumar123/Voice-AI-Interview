import whisper
import sys
import json
import os

# Load Whisper Small Model
# (The model will be downloaded automatically the first time)

print("Loading Whisper Small Model...", file=sys.stderr)

model = whisper.load_model("small")

print("Whisper Small Model Loaded Successfully!", file=sys.stderr)


def transcribe_audio(audio_path):
    result = model.transcribe(
        audio_path,
        language="en",
        fp16=False,
        initial_prompt="""
        This is a technical computer science mock interview.

        Possible technical words include:
        Stack, Queue, LIFO, FIFO,
        Array, String, Linked List,
        Tree, Binary Tree, Binary Search Tree,
        Heap, Graph,
        DFS, BFS,
        HashMap, Hash Table,
        JavaScript, React, Node.js,
        Express.js, MongoDB,
        HTML, CSS,
        API, JSON,
        OOP, Class, Object,
        Encapsulation, Inheritance,
        Polymorphism, Abstraction,
        SQL, NoSQL,
        Algorithm,
        Data Structure,
        Recursion,
        Dynamic Programming,
        Time Complexity,
        Space Complexity,
        Binary Search,
        Merge Sort,
        Quick Sort,
        Bubble Sort,
        Selection Sort,
        Insertion Sort,
        C++, Java, Python.
        """
    )

    return result["text"].strip()


if __name__ == "__main__":

    if len(sys.argv) < 2:
        print(json.dumps({
            "success": False,
            "error": "Audio path not provided"
        }))
        sys.exit(1)

    audio_path = sys.argv[1]

    if not os.path.exists(audio_path):
        print(json.dumps({
            "success": False,
            "error": "Audio file not found"
        }))
        sys.exit(1)

    try:
        transcript = transcribe_audio(audio_path)

        print(json.dumps({
            "success": True,
            "transcript": transcript
        }))

    except Exception as e:
        print(json.dumps({
            "success": False,
            "error": str(e)
        }))