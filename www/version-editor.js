(function () {
  "use strict";
  window.createVersionEditor = function (host, difficulty, getCatalog) {
    host.innerHTML =
      '<fieldset class="version-editor"><legend>Nota yapısı</legend><label>Gösterim<select data-v="mode"><option value="single">Tek nota — kolay / orta / zor</option><option value="version">Çok versiyonlu eser</option></select></label><div data-v="fields" hidden><label>Eser grubu<select data-v="existing"><option value="">Yeni eser grubu oluştur</option></select></label><label>Grup kimliği<input data-v="id" placeholder="ornek-eser" pattern="[a-z0-9]+(?:-[a-z0-9]+)*" maxlength="100"></label><label>Eser adı (Latin)<input data-v="latin" maxlength="160"></label><label>Eser adı (Uygurca)<input data-v="ug" dir="rtl" maxlength="160"></label><label>Versiyon seviyesi<input data-v="level" type="number" min="1" step="1" value="1"></label><p>Her seviyenin nota dosyalarını ayrı kaydedin. Aynı eser grubunu seçtiğiniz notalar tek katmanlı kartta toplanır. Sıralama seviye numarasına göredir; versiyon sayısı sınırlı değildir.</p><div class="version-legend"><span data-band="1">1. seviye</span><span data-band="2">2. seviye</span><span data-band="3">3. seviye</span><span data-band="4">4. seviye</span><span data-band="5">5+ seviye</span></div></div></fieldset>';
    const q = (n) => host.querySelector('[data-v="' + n + '"]');
    let editing = null;
    function refresh() {
      const groups = new Map();
      getCatalog()
        .filter(ScoreVersions.isVersion)
        .forEach((s) => groups.set(s.versionGroup.id, s.versionGroup));
      q("existing").replaceChildren(
        new Option("Yeni eser grubu oluştur", ""),
        ...Array.from(groups.values(), (g) => new Option(g.title.latin, g.id)),
      );
    }
    function sync() {
      const active = q("mode").value === "version";
      q("fields").hidden = !active;
      difficulty.disabled = active;
      difficulty.required = !active;
      for (const k of ["id", "latin", "ug", "level", "existing"]) q(k).disabled = !active;
      for (const k of ["id", "latin", "level"]) q(k).required = active;
    }
    function set(song) {
      refresh();
      editing = song?.id || null;
      const g = song?.versionGroup;
      q("mode").value = g ? "version" : "single";
      q("existing").value = g?.id || "";
      q("id").value = g?.id || "";
      q("latin").value = g?.title.latin || "";
      q("ug").value = g?.title.ug || "";
      q("level").value = song?.versionLevel || 1;
      sync();
    }
    q("mode").onchange = () => {
      refresh();
      sync();
    };
    q("existing").onchange = () => {
      const song = getCatalog().find((s) => s.versionGroup?.id === q("existing").value);
      const g = song?.versionGroup;
      q("id").value = g?.id || "";
      q("latin").value = g?.title.latin || "";
      q("ug").value = g?.title.ug || "";
      q("level").value = g
        ? Math.max(
            ...getCatalog()
              .filter((s) => s.versionGroup?.id === g.id)
              .map((s) => s.versionLevel),
          ) + 1
        : 1;
    };
    function read() {
      if (q("mode").value !== "version") return {};
      const fields = {
        versionGroup: {
          id: q("id").value.trim(),
          title: { latin: q("latin").value.trim(), ug: q("ug").value.trim() },
        },
        versionLevel: Number(q("level").value),
      };
      ScoreVersions.validate(
        getCatalog()
          .filter((s) => s.id !== editing)
          .concat({ ...fields, id: editing || "draft", simplePages: ["draft"], notationPages: [] }),
      );
      return fields;
    }
    set(null);
    return { set, read };
  };
})();
