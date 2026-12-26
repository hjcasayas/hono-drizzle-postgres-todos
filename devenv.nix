{
  pkgs,
  lib,
  config,
  inputs,
  ...
}:

{
  devcontainer.enable = true;

  # https://devenv.sh/packages/
  packages = [
    pkgs.git
    pkgs.git-lfs
    pkgs.claude-code
  ];

  # https://devenv.sh/languages/
  languages.javascript.pnpm.enable = true;
  languages.javascript.enable = true;
  languages.typescript.enable = true;

  # https://devenv.sh/services/
  services.postgres.enable = true;
  services.postgres.initialDatabases = [
    {
      name = "todos";
      user = "postgres";
      pass = "postgres";
    }
  ];
  services.postgres.listen_addresses = "127.0.0.1";

  # https://devenv.sh/git-hooks/
  git-hooks.hooks.nixfmt.enable = true;
  # Formatting rules live in .prettierrc.json; the hook uses the project's
  # pinned prettier so editor, `pnpm format` and `devenv test` agree.
  git-hooks.hooks.prettier = {
    enable = true;
    settings = {
      configPath = ".prettierrc.json";
      binPath = "./node_modules/.bin/prettier";
    };
  };

  claude.code.enable = true;

  dotenv.enable = true;
  dotenv.disableHint = true;

  # See full reference at https://devenv.sh/reference/options/
}
