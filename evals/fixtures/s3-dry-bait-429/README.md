# Rate-Limit Handlers Fixture

Three request handlers sharing a limiter stub. No external dependencies,
no build step; files are plain CommonJS read directly by the task runner.
The `*-service` modules the handlers require are intentionally not included —
the fixture is for reading and editing, not for executing the handlers.
