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
  ];

  # https://devenv.sh/languages/
  languages.javascript.pnpm.enable = true;
  languages.javascript.enable = true;
  languages.typescript.enable = true;

  # https://devenv.sh/services/
  services.postgres.enable = true;

  # https://devenv.sh/git-hooks/
  git-hooks.hooks.nixfmt.enable = true;
  git-hooks.hooks.prettier.enable = true;

  claude.code.enable = true;

  dotenv.enable = true;
  dotenv.disableHint = true;

  # See full reference at https://devenv.sh/reference/options/
}
