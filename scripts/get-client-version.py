"""docs_version/version.jsonを含むUnityバンドルだけを取得する。"""

import json
import os
import subprocess
import sys
from pathlib import Path


ROOT = Path(__file__).resolve().parents[1]
TOOL_ROOT = ROOT / "scripts" / "majsoul-client-data"
OUTPUT_ROOT = ROOT / "temp" / "client-version"
FETCHED_ROOT = OUTPUT_ROOT / "fetched"
SETTINGS_URL = (
    "https://appstatic.mahjongsoul.com/v4/jp/clientbundlesettings/"
    "jp-release.json"
)


def restart_with_submodule_python() -> None:
    if os.name == "nt":
        venv_python = TOOL_ROOT / ".venv" / "Scripts" / "python.exe"
    else:
        venv_python = TOOL_ROOT / ".venv" / "bin" / "python"

    if not venv_python.exists():
        return

    if Path(sys.executable).resolve() != venv_python.resolve():
        completed = subprocess.run(
            [str(venv_python), *sys.argv],
            check=False,
        )
        raise SystemExit(completed.returncode)


restart_with_submodule_python()

sys.path.insert(0, str(TOOL_ROOT / "src"))

from majsoul_client_data.bundles import (  # noqa: E402
    BUNDLE_LIMIT,
    parse_bundle_index,
    select_bundles,
)
from majsoul_client_data.download import download_snapshot  # noqa: E402
from majsoul_client_data.extract import read_text_assets  # noqa: E402
from majsoul_client_data.http import MetadataHTTPClient  # noqa: E402


DOCS_VERSION_ASSET = "MyAssets/docs_version/version.json"


def main() -> None:
    # settings、warehouse、bundle_hash、bundle_infoだけを取得する。
    with MetadataHTTPClient(timeout=30, max_requests=5) as client:
        result = download_snapshot(
            client,
            client_settings_url=SETTINGS_URL,
            output_dir=FETCHED_ROOT,
            metadata_only=True,
            overwrite=True,
        )

        manifest = result["manifest"]
        index_path = FETCHED_ROOT / "metadata" / "bundle_info_so.majset"
        bundles, assets = parse_bundle_index(index_path.read_bytes())
        selected = select_bundles(bundles, assets)
        target = next(
            bundle
            for bundle in selected
            if DOCS_VERSION_ASSET in bundle["assets"]
        )

        bundle_url = manifest["profile_base_url"] + target["name"]
        bundle_body = client.get_bytes(bundle_url, max_bytes=BUNDLE_LIMIT)

    texts = read_text_assets(bundle_body)
    versions = []
    for name, values in texts.items():
        if "version" not in name.lower():
            continue
        for body in values:
            try:
                payload = json.loads(body.decode("utf-8-sig"))
            except (UnicodeDecodeError, json.JSONDecodeError):
                continue
            version = payload.get("version") if isinstance(payload, dict) else None
            if isinstance(version, str) and version:
                versions.append((name, version))

    docs_versions = [version for name, version in versions if name == "version"]
    if len(docs_versions) != 1:
        raise RuntimeError(f"有効なdocs_versionが見つかりませんでした: {versions}")

    version = docs_versions[0]

    print(f"クライアントバージョン: {version}")
    input("Enterキーを押すと終了します...")


if __name__ == "__main__":
    main()
