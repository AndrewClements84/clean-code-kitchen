# Authoring a recipe

1. Update a typed `Lesson` in `src/lessons.ts`.
2. Write the short explanation, broken example, prediction question, and explanation of the correct prediction.
3. Supply three refactor options with complete code snippets. Keep the best answer about the principle, not a trivial syntax fix.
4. Update the corresponding bounded simulation in `src/workshop.ts`. Keep its behaviour aligned with the displayed snippet. Label structural assessments as design reviews.
5. Include tradeoffs and a transfer quiz in a different domain. Keep `correctChoice`, `predictionAnswer`, and `quizAnswer` zero-indexed and in range.
6. Add edge-case coverage when the contract requires it. Run unit tests and the full course browser journey.
7. Review copy, snippets, feedback, and accessibility in both themes.

For monetary examples, lesson inputs are small teaching values. Production financial systems require an explicit money representation and rounding policy; these snippets do not constitute payment-processing code.

The current course uses five stable `LessonId` values. A new course should receive its own identity rather than reusing SOLID completion IDs. See the architecture note before adding a new course abstraction.
