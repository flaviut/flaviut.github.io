{
  inputs.nixpkgs.url = "github:NixOS/nixpkgs/nixos-unstable";

  outputs = { nixpkgs, ... }:
    let
      forSystems = nixpkgs.lib.genAttrs [ "x86_64-linux" "aarch64-linux" "x86_64-darwin" "aarch64-darwin" ];
      pkgsFor = system: import nixpkgs { inherit system; };
    in {
      packages = forSystems (system:
        let pkgs = pkgsFor system;
        in {
          default = pkgs.buildNpmPackage {
            pname = "flaviutamas-site";
            version = "1.0.0";
            src = pkgs.lib.cleanSourceWith {
              src = ./.;
              filter = path: type:
                pkgs.lib.cleanSourceFilter path type &&
                !(builtins.elem (baseNameOf path) [ "node_modules" ".astro" "dist" "result" "_site" "vendor" ".bundle" ".idea" ]);
            };
            nodejs = pkgs.nodejs_26;
            npmDepsHash = "sha256-21frST2bzSlHGVTaHJjiWNfrT4kietdxXtNBZ8L3nHc=";
            doCheck = true;
            checkPhase = ''
              runHook preCheck
              npm run check
              runHook postCheck
            '';
            ASTRO_TELEMETRY_DISABLED = "1";
            installPhase = ''
              runHook preInstall
              cp -r dist "$out"
              runHook postInstall
            '';
          };
        });

      devShells = forSystems (system:
        let pkgs = pkgsFor system;
        in {
          default = pkgs.mkShell {
            packages = with pkgs; [ nodejs_26 gnumake imagemagick exiftool ];
            ASTRO_TELEMETRY_DISABLED = "1";
          };
        });
    };
}
