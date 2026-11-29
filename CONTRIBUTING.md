# Contributing to chat-map

Thank you for your interest. chat-map is a small project maintained
by one person, so small and focused contributions are the most
welcome kind.

## Reporting bugs

- Please check the existing Issues first.
- Include what you expected, what actually happened, the steps to
  reproduce it, and your environment (OS, browser). If a generated
  map misbehaves, a small sample of the input that triggers it
  helps a lot.

## Suggesting a feature

Open an Issue and describe the use case first, before writing code.
A short conversation up front saves us both time.

## Sending a pull request

1. Fork the repository and work on a topic branch.
2. Keep the change small: one topic per pull request.
3. Run the test suite before submitting:

   ```
   python3 tests/run_tests.py
   ```

   All checks must pass. The same suite runs in CI on every push.
4. In the description, say what changed, why, and how you verified it.
5. The templates stay single-file and self-contained by design;
   please do not split them or add external dependencies.

## AI-assisted contributions

Using AI tools is fine, and there is no need to hide it — please
mention it in the pull request. You are responsible for what you
submit: understand the code, keep it as small as you would write by
hand, and be able to explain it. Large, unexplained, machine-generated
pull requests may be closed without a full review; review time is the
scarcest resource in a one-person project.

## Conduct

Be kind and concrete. Disagreement about code is welcome; personal
attacks are not.

## License

By contributing, you agree that your contributions are licensed
under the MIT License, the same license as the project.
