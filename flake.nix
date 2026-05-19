{
  description = "Minimal devshell";

  inputs.devshell.url = "github:numtide/devshell";
  inputs.flake-utils.url = "github:numtide/flake-utils";
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixpkgs-unstable";

  outputs = {
    self,
    flake-utils,
    devshell,
    nixpkgs,
    ...
  }:
    flake-utils.lib.eachDefaultSystem (system: {
      devShells.default = let
        pkgs = import nixpkgs {
          inherit system;
          config.allowUnfreePredicate = pkg:
            builtins.elem (nixpkgs.lib.getName pkg) [
              "graphite-cli"
            ];
          overlays = [devshell.overlays.default];
        };
      in
        pkgs.devshell.mkShell {
          devshell.packages = with pkgs; [
            nodejs_latest
            yarn
            openssl
            prisma-engines_6
            graphite-cli
            biome
          ];
          env = [
            {
              name = "PKG_CONFIG_PATH";
              value = "${pkgs.openssl.dev}/lib/pkgconfig";
            }
            {
              name = "PRISMA_SCHEMA_ENGINE_BINARY";
              value = "${pkgs.prisma-engines_6}/bin/schema-engine";
            }
            {
              name = "PRISMA_QUERY_ENGINE_BINARY";
              value = "${pkgs.prisma-engines_6}/bin/query-engine";
            }
            {
              name = "PRISMA_QUERY_ENGINE_LIBRARY";
              value = "${pkgs.prisma-engines_6}/lib/libquery_engine.node";
            }
            {
              name = "PRISMA_FMT_BINARY";
              value = "${pkgs.prisma-engines_6}/bin/prisma-fmt";
            }
          ];
        };
    });
}
