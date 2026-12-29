/* PCMarket Mini Darboğaz Hesaplayıcı
 * Veri: PCMarketRP src/data/systemCatalog/cpuCatalog.ts & gpuCatalog.ts (popüler 51 CPU, 75 GPU)
 * Mantık: PCMarketRP src/lib/bottleneckEstimate.ts (RESOLUTION_CPU_LOAD / RESOLUTION_GPU_LOAD, headroom farkı)
 */
(function () {
  "use strict";

  var CPUS = [{"model":"Ryzen 7 9800X3D","brand":"AMD","socket":"AM5","tdp":120,"score":98},{"model":"Ryzen 9 9950X3D","brand":"AMD","socket":"AM5","tdp":170,"score":98},{"model":"Ryzen 7 7800X3D","brand":"AMD","socket":"AM5","tdp":120,"score":96},{"model":"Ryzen 9 7950X3D","brand":"AMD","socket":"AM5","tdp":120,"score":96},{"model":"Core Ultra 9 285K","brand":"Intel","socket":"LGA1851","tdp":125,"score":94},{"model":"Ryzen 9 9950X","brand":"AMD","socket":"AM5","tdp":170,"score":94},{"model":"Core i9-14900K","brand":"Intel","socket":"LGA1700","tdp":125,"score":92},{"model":"Core Ultra 7 265K","brand":"Intel","socket":"LGA1851","tdp":125,"score":92},{"model":"Ryzen 9 7950X","brand":"AMD","socket":"AM5","tdp":170,"score":92},{"model":"Core i9-13900K","brand":"Intel","socket":"LGA1700","tdp":125,"score":90},{"model":"Core Ultra 5 245K","brand":"Intel","socket":"LGA1851","tdp":125,"score":90},{"model":"Ryzen 7 9700X","brand":"AMD","socket":"AM5","tdp":65,"score":90},{"model":"Ryzen 9 7900X","brand":"AMD","socket":"AM5","tdp":170,"score":90},{"model":"Core i7-14700K","brand":"Intel","socket":"LGA1700","tdp":125,"score":88},{"model":"Ryzen 5 9600X","brand":"AMD","socket":"AM5","tdp":65,"score":88},{"model":"Core i7-13700K","brand":"Intel","socket":"LGA1700","tdp":125,"score":86},{"model":"Ryzen 7 7700X","brand":"AMD","socket":"AM5","tdp":105,"score":86},{"model":"Core i5-14600K","brand":"Intel","socket":"LGA1700","tdp":125,"score":84},{"model":"Ryzen 7 7700","brand":"AMD","socket":"AM5","tdp":65,"score":84},{"model":"Core i7-12700K","brand":"Intel","socket":"LGA1700","tdp":125,"score":80},{"model":"Ryzen 5 7600X","brand":"AMD","socket":"AM5","tdp":105,"score":80},{"model":"Ryzen 5 7600","brand":"AMD","socket":"AM5","tdp":65,"score":78},{"model":"Ryzen 7 5800X3D","brand":"AMD","socket":"AM4","tdp":105,"score":78},{"model":"Ryzen 9 5950X","brand":"AMD","socket":"AM4","tdp":105,"score":78},{"model":"Core i5-13400F","brand":"Intel","socket":"LGA1700","tdp":65,"score":74},{"model":"Ryzen 7 5700X3D","brand":"AMD","socket":"AM4","tdp":105,"score":74},{"model":"Ryzen 9 5900X","brand":"AMD","socket":"AM4","tdp":105,"score":74},{"model":"Core i5-12400F","brand":"Intel","socket":"LGA1700","tdp":65,"score":68},{"model":"Ryzen 7 5800X","brand":"AMD","socket":"AM4","tdp":105,"score":68},{"model":"Ryzen 7 5700X","brand":"AMD","socket":"AM4","tdp":65,"score":66},{"model":"Ryzen 5 5600X","brand":"AMD","socket":"AM4","tdp":65,"score":62},{"model":"Ryzen 9 3900X","brand":"AMD","socket":"AM4","tdp":105,"score":62},{"model":"Core i7-11700K","brand":"Intel","socket":"LGA1200","tdp":125,"score":60},{"model":"Ryzen 5 5600","brand":"AMD","socket":"AM4","tdp":65,"score":60},{"model":"Core i5-11600K","brand":"Intel","socket":"LGA1200","tdp":125,"score":56},{"model":"Core i7-10700K","brand":"Intel","socket":"LGA1200","tdp":125,"score":56},{"model":"Ryzen 5 5600G","brand":"AMD","socket":"AM4","tdp":65,"score":56},{"model":"Core i9-9900K","brand":"Intel","socket":"LGA1151","tdp":95,"score":54},{"model":"Ryzen 5 5500","brand":"AMD","socket":"AM4","tdp":65,"score":54},{"model":"Ryzen 7 3700X","brand":"AMD","socket":"AM4","tdp":65,"score":54},{"model":"Core i5-10600K","brand":"Intel","socket":"LGA1200","tdp":125,"score":52},{"model":"Core i5-11400F","brand":"Intel","socket":"LGA1200","tdp":65,"score":52},{"model":"Core i7-9700K","brand":"Intel","socket":"LGA1151","tdp":95,"score":50},{"model":"Core i5-10400F","brand":"Intel","socket":"LGA1200","tdp":65,"score":48},{"model":"Ryzen 5 3600","brand":"AMD","socket":"AM4","tdp":65,"score":48},{"model":"Core i5-9600K","brand":"Intel","socket":"LGA1151","tdp":95,"score":44},{"model":"Ryzen 3 3300X","brand":"AMD","socket":"AM4","tdp":65,"score":44},{"model":"Ryzen 3 3100","brand":"AMD","socket":"AM4","tdp":65,"score":42},{"model":"Core i3-10100F","brand":"Intel","socket":"LGA1200","tdp":65,"score":40},{"model":"Core i5-9400F","brand":"Intel","socket":"LGA1151","tdp":65,"score":40},{"model":"Core i3-9100F","brand":"Intel","socket":"LGA1151","tdp":65,"score":34}];
  var GPUS = [{"model":"RTX 5090","brand":"NVIDIA","vram":32,"tdp":575,"score":100,"psu":1000},{"model":"RTX 4090","brand":"NVIDIA","vram":24,"tdp":450,"score":96,"psu":850},{"model":"RTX 5080","brand":"NVIDIA","vram":16,"tdp":360,"score":90,"psu":850},{"model":"RX 7900 XTX","brand":"AMD","vram":24,"tdp":355,"score":90,"psu":850},{"model":"RTX 4080 Super","brand":"NVIDIA","vram":16,"tdp":320,"score":86,"psu":750},{"model":"RX 9070 XT","brand":"AMD","vram":16,"tdp":304,"score":86,"psu":750},{"model":"RTX 4080","brand":"NVIDIA","vram":16,"tdp":320,"score":84,"psu":750},{"model":"RX 7900 XT","brand":"AMD","vram":20,"tdp":300,"score":84,"psu":750},{"model":"RTX 5070 Ti","brand":"NVIDIA","vram":16,"tdp":300,"score":82,"psu":750},{"model":"RTX 3090","brand":"NVIDIA","vram":24,"tdp":350,"score":80,"psu":750},{"model":"RX 6950 XT","brand":"AMD","vram":16,"tdp":335,"score":80,"psu":850},{"model":"RX 6900 XT","brand":"AMD","vram":16,"tdp":300,"score":78,"psu":750},{"model":"RX 7900 GRE","brand":"AMD","vram":16,"tdp":260,"score":78,"psu":700},{"model":"RX 9070","brand":"AMD","vram":16,"tdp":220,"score":78,"psu":650},{"model":"RTX 3080 Ti","brand":"NVIDIA","vram":12,"tdp":350,"score":76,"psu":750},{"model":"RTX 4070 Ti Super","brand":"NVIDIA","vram":16,"tdp":285,"score":76,"psu":700},{"model":"RTX 4070 Ti","brand":"NVIDIA","vram":12,"tdp":285,"score":74,"psu":700},{"model":"RTX 5070","brand":"NVIDIA","vram":12,"tdp":250,"score":74,"psu":650},{"model":"RX 6800 XT","brand":"AMD","vram":16,"tdp":300,"score":74,"psu":750},{"model":"RTX 3080 12GB","brand":"NVIDIA","vram":12,"tdp":350,"score":72,"psu":750},{"model":"RX 7800 XT","brand":"AMD","vram":16,"tdp":263,"score":72,"psu":700},{"model":"RTX 3080","brand":"NVIDIA","vram":10,"tdp":320,"score":70,"psu":750},{"model":"RTX 4070 Super","brand":"NVIDIA","vram":12,"tdp":220,"score":68,"psu":650},{"model":"RX 6800","brand":"AMD","vram":16,"tdp":250,"score":68,"psu":650},{"model":"RTX 4070","brand":"NVIDIA","vram":12,"tdp":200,"score":64,"psu":650},{"model":"RTX 5060 Ti","brand":"NVIDIA","vram":16,"tdp":180,"score":64,"psu":550},{"model":"RX 7700 XT","brand":"AMD","vram":12,"tdp":245,"score":64,"psu":650},{"model":"RX 9060 XT","brand":"AMD","vram":16,"tdp":180,"score":64,"psu":550},{"model":"RTX 3070 Ti","brand":"NVIDIA","vram":8,"tdp":290,"score":62,"psu":750},{"model":"RX 6750 XT","brand":"AMD","vram":12,"tdp":250,"score":60,"psu":650},{"model":"Arc B580","brand":"Intel","vram":12,"tdp":190,"score":58,"psu":550},{"model":"RTX 2080 Ti","brand":"NVIDIA","vram":11,"tdp":250,"score":58,"psu":650},{"model":"RTX 3070","brand":"NVIDIA","vram":8,"tdp":220,"score":58,"psu":650},{"model":"RX 6700 XT","brand":"AMD","vram":12,"tdp":230,"score":58,"psu":650},{"model":"RTX 5060","brand":"NVIDIA","vram":8,"tdp":145,"score":56,"psu":500},{"model":"RTX 4060 Ti 16GB","brand":"NVIDIA","vram":16,"tdp":165,"score":55,"psu":500},{"model":"RTX 2080 Super","brand":"NVIDIA","vram":8,"tdp":250,"score":54,"psu":650},{"model":"RTX 4060 Ti","brand":"NVIDIA","vram":8,"tdp":160,"score":54,"psu":500},{"model":"RX 7600 XT","brand":"AMD","vram":16,"tdp":190,"score":54,"psu":550},{"model":"Arc B570","brand":"Intel","vram":10,"tdp":150,"score":52,"psu":500},{"model":"RTX 2080","brand":"NVIDIA","vram":8,"tdp":215,"score":52,"psu":650},{"model":"RTX 3060 Ti","brand":"NVIDIA","vram":8,"tdp":200,"score":52,"psu":600},{"model":"Arc A770 16GB","brand":"Intel","vram":16,"tdp":225,"score":50,"psu":600},{"model":"RX 7600","brand":"AMD","vram":8,"tdp":165,"score":50,"psu":550},{"model":"Arc A770 8GB","brand":"Intel","vram":8,"tdp":225,"score":48,"psu":600},{"model":"GTX 1080 Ti","brand":"NVIDIA","vram":11,"tdp":250,"score":48,"psu":600},{"model":"RTX 2070 Super","brand":"NVIDIA","vram":8,"tdp":215,"score":48,"psu":550},{"model":"RX 6650 XT","brand":"AMD","vram":8,"tdp":176,"score":48,"psu":500},{"model":"Arc A750","brand":"Intel","vram":8,"tdp":225,"score":46,"psu":600},{"model":"RTX 4060","brand":"NVIDIA","vram":8,"tdp":115,"score":46,"psu":450},{"model":"RX 5700 XT","brand":"AMD","vram":8,"tdp":225,"score":46,"psu":600},{"model":"RX 6600 XT","brand":"AMD","vram":8,"tdp":160,"score":46,"psu":500},{"model":"RTX 2070","brand":"NVIDIA","vram":8,"tdp":175,"score":44,"psu":550},{"model":"RTX 3060","brand":"NVIDIA","vram":12,"tdp":170,"score":44,"psu":550},{"model":"GTX 1080","brand":"NVIDIA","vram":8,"tdp":180,"score":42,"psu":500},{"model":"RTX 2060 Super","brand":"NVIDIA","vram":8,"tdp":175,"score":42,"psu":550},{"model":"RX 5700","brand":"AMD","vram":8,"tdp":180,"score":42,"psu":550},{"model":"RX 6600","brand":"AMD","vram":8,"tdp":132,"score":42,"psu":450},{"model":"Arc A580","brand":"Intel","vram":8,"tdp":175,"score":38,"psu":500},{"model":"GTX 1070 Ti","brand":"NVIDIA","vram":8,"tdp":180,"score":38,"psu":500},{"model":"RTX 2060","brand":"NVIDIA","vram":6,"tdp":160,"score":38,"psu":500},{"model":"RX 5600 XT","brand":"AMD","vram":6,"tdp":150,"score":38,"psu":500},{"model":"GTX 1070","brand":"NVIDIA","vram":8,"tdp":150,"score":36,"psu":500},{"model":"RTX 3050","brand":"NVIDIA","vram":8,"tdp":130,"score":36,"psu":450},{"model":"GTX 1660 Ti","brand":"NVIDIA","vram":6,"tdp":120,"score":35,"psu":450},{"model":"GTX 1660 Super","brand":"NVIDIA","vram":6,"tdp":125,"score":34,"psu":450},{"model":"GTX 1660","brand":"NVIDIA","vram":6,"tdp":120,"score":32,"psu":400},{"model":"RX 5500 XT","brand":"AMD","vram":8,"tdp":130,"score":32,"psu":450},{"model":"RX 590","brand":"AMD","vram":8,"tdp":175,"score":32,"psu":500},{"model":"GTX 1060 6GB","brand":"NVIDIA","vram":6,"tdp":120,"score":30,"psu":400},{"model":"GTX 1650 Super","brand":"NVIDIA","vram":4,"tdp":100,"score":30,"psu":350},{"model":"RX 580","brand":"AMD","vram":8,"tdp":185,"score":30,"psu":500},{"model":"GTX 1650","brand":"NVIDIA","vram":4,"tdp":75,"score":26,"psu":300},{"model":"RX 570","brand":"AMD","vram":4,"tdp":150,"score":26,"psu":450},{"model":"GTX 1050 Ti","brand":"NVIDIA","vram":4,"tdp":75,"score":24,"psu":300}];

  var RES_CPU = { "1080p": 1.05, "1440p": 0.95, "4K": 0.85 };
  var RES_GPU = { "1080p": 0.95, "1440p": 1.20, "4K": 1.65 };

  var TIER_LABEL = {
    giris: "Giriş seviyesi",
    orta: "Orta seviye",
    ust: "Üst seviye",
    amiral: "Amiral gemisi"
  };

  function getTier(cpuScore, gpuScore) {
    var avg = (cpuScore + gpuScore) / 2;
    if (avg >= 80) return "amiral";
    if (avg >= 60) return "ust";
    if (avg >= 38) return "orta";
    return "giris";
  }

  function computePair(cpuScoreIn, gpuScoreIn, resolution, useCase) {
    var cpuScore = cpuScoreIn;
    var gpuScore = gpuScoreIn;
    if (useCase === "is") {
      cpuScore = Math.min(100, Math.round(cpuScore * 0.92));
    }
    var cpuEff = cpuScore / RES_CPU[resolution];
    var gpuEff = gpuScore / RES_GPU[resolution];
    var sumEff = Math.max(cpuEff + gpuEff, 1);
    var diff = Math.abs(cpuEff - gpuEff);
    var percent = Math.min(55, Math.round((diff / sumEff) * 100));

    var limitingSide = "Dengeli";
    var upgradeTarget = "none";
    if (percent >= 8) {
      if (cpuEff < gpuEff) {
        limitingSide = "İşlemci";
        upgradeTarget = "cpu";
      } else {
        limitingSide = "Ekran kartı";
        upgradeTarget = "gpu";
      }
    }

    var tier = getTier(cpuScoreIn, gpuScoreIn);
    var tone = "ok";
    if (limitingSide === "Dengeli" || percent < 8) {
      tone = tier === "giris" ? "warn" : "ok";
    } else if (percent < 18) {
      tone = "warn";
    } else {
      tone = "bad";
    }

    return {
      percent: percent,
      limitingSide: limitingSide,
      upgradeTarget: upgradeTarget,
      cpuEff: cpuEff,
      gpuEff: gpuEff,
      tier: tier,
      tierLabel: TIER_LABEL[tier],
      tone: tone
    };
  }

  function formatSummary(cpu, gpu, res, useCase) {
    var core = computePair(cpu.score, gpu.score, res, useCase);
    var useLabel = useCase === "is" ? "iş ve yayın" : "oyun";
    var verdict, explanation, suggestion;

    if (core.limitingSide === "Dengeli" && core.tier === "giris") {
      verdict = "Dengeli, giriş seviyesi";
      explanation = res + " " + useLabel + " için iki parça birbirine yakın (~%" + core.percent + " fark) ama genel güç giriş seviyesinde.";
      suggestion = "Hafif oyunlar ve günlük kullanım için uygun. İleride tek parçayı çok yükseltirsen diğer taraf geri kalabilir.";
    } else if (core.limitingSide === "Dengeli") {
      verdict = "Dengeli eşleşme";
      explanation = res + " " + useLabel + " senaryosunda " + cpu.model + " ile " + gpu.model + " birbirini iyi besliyor (fark ~%" + core.percent + ").";
      suggestion = "Zorunlu bir yükseltme görünmüyor. Bütçeni istersen RAM, SSD ya da soğutmaya ayırabilirsin.";
    } else if (core.limitingSide === "İşlemci") {
      verdict = "İşlemci darboğazı";
      explanation = res + " " + useLabel + " yükünde " + cpu.model + ", " + gpu.model + " kartının hızına yetişmekte zorlanıyor (~%" + core.percent + " fark).";
      suggestion = "Daha güçlü bir işlemciye geçmek ya da mümkünse " + (res === "1080p" ? "1440p çözünürlüğe çıkmak" : "CPU odaklı ayarları hafifletmek") + " dengeyi iyileştirir.";
    } else {
      verdict = "Ekran kartı darboğazı";
      explanation = res + " " + useLabel + " yükünde " + gpu.model + ", işlemciye göre daha erken sınıra ulaşıyor (~%" + core.percent + " fark).";
      suggestion = res === "4K"
        ? "4K çözünürlük ekran kartına ağır yük bindirir. Grafik ayarlarını düşürmek veya daha güçlü bir kart seçmek FPS'i artırır."
        : "Daha güçlü bir ekran kartı seçmek ya da grafik kalitesini biraz kısmak performansı belirgin artırır.";
    }

    var heatmap = ["1080p", "1440p", "4K"].map(function (r) {
      var c = computePair(cpu.score, gpu.score, r, useCase);
      return { res: r, percent: c.percent, limitingSide: c.limitingSide, tone: c.tone };
    });

    return {
      core: core,
      verdict: verdict,
      explanation: explanation,
      suggestion: suggestion,
      heatmap: heatmap
    };
  }

  function norm(str) {
    return String(str || "")
      .toLowerCase()
      .replace(/ı/g, "i")
      .replace(/ğ/g, "g")
      .replace(/ü/g, "u")
      .replace(/ş/g, "s")
      .replace(/ö/g, "o")
      .replace(/ç/g, "c")
      .replace(/[^a-z0-9]+/g, " ")
      .trim();
  }

  function createCombobox(opts) {
    var input = document.getElementById(opts.inputId);
    var list = document.getElementById(opts.listId);
    var toggle = document.getElementById(opts.toggleId);
    if (!input || !list) return null;

    var items = opts.items;
    var selected = opts.initial;
    var filtered = items.slice();
    var activeIndex = -1;
    var isOpen = false;

    function itemLabel(item) {
      return item.brand + " " + item.model;
    }

    function itemMeta(item) {
      return opts.kind === "cpu"
        ? item.socket + " · " + item.tdp + "W"
        : item.vram + " GB · " + item.tdp + "W";
    }

    function renderList() {
      list.innerHTML = "";
      if (!filtered.length) {
        var empty = document.createElement("li");
        empty.className = "cb-empty";
        empty.textContent = "Eşleşen model bulunamadı.";
        list.appendChild(empty);
        return;
      }
      filtered.forEach(function (item, idx) {
        var li = document.createElement("li");
        li.className = "cb-option" + (idx === activeIndex ? " is-active" : "") + (selected && item.model === selected.model ? " is-selected" : "");
        li.setAttribute("role", "option");
        li.setAttribute("id", opts.listId + "-opt-" + idx);
        li.setAttribute("aria-selected", selected && item.model === selected.model ? "true" : "false");

        var nameSpan = document.createElement("span");
        nameSpan.className = "cb-opt-name";
        nameSpan.textContent = itemLabel(item);

        var metaSpan = document.createElement("span");
        metaSpan.className = "cb-opt-meta";
        metaSpan.textContent = itemMeta(item);

        li.appendChild(nameSpan);
        li.appendChild(metaSpan);
        li.addEventListener("mousedown", function (e) {
          e.preventDefault();
          choose(item);
        });
        list.appendChild(li);
      });
    }

    function filterItems(query) {
      var q = norm(query);
      if (!q) {
        filtered = items.slice();
      } else {
        var tokens = q.split(" ");
        filtered = items.filter(function (item) {
          var hay = norm(itemLabel(item) + " " + (item.socket || "") + " " + (item.vram ? item.vram + "gb" : ""));
          return tokens.every(function (t) { return hay.indexOf(t) !== -1; });
        });
      }
      activeIndex = filtered.length ? 0 : -1;
      renderList();
    }

    function open(showAll) {
      if (showAll) filterItems("");
      isOpen = true;
      list.hidden = false;
      input.setAttribute("aria-expanded", "true");
    }

    function close() {
      isOpen = false;
      list.hidden = true;
      input.setAttribute("aria-expanded", "false");
      input.removeAttribute("aria-activedescendant");
      if (selected) {
        input.value = itemLabel(selected);
      }
    }

    function choose(item) {
      selected = item;
      input.value = itemLabel(item);
      close();
      opts.onChange(item);
    }

    function scrollActive() {
      if (activeIndex < 0) return;
      var el = document.getElementById(opts.listId + "-opt-" + activeIndex);
      if (el) {
        input.setAttribute("aria-activedescendant", el.id);
        el.scrollIntoView({ block: "nearest" });
      }
    }

    input.value = itemLabel(selected);

    input.addEventListener("focus", function () {
      input.select();
      open(true);
    });

    input.addEventListener("input", function () {
      filterItems(input.value);
      if (!isOpen) open(false);
    });

    input.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        if (!isOpen) { open(false); return; }
        if (filtered.length) {
          activeIndex = (activeIndex + 1) % filtered.length;
          renderList();
          scrollActive();
        }
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        if (!isOpen) { open(false); return; }
        if (filtered.length) {
          activeIndex = (activeIndex - 1 + filtered.length) % filtered.length;
          renderList();
          scrollActive();
        }
      } else if (e.key === "Enter") {
        if (isOpen && activeIndex >= 0 && filtered[activeIndex]) {
          e.preventDefault();
          choose(filtered[activeIndex]);
        }
      } else if (e.key === "Escape") {
        if (isOpen) {
          e.preventDefault();
          close();
        }
      }
    });

    input.addEventListener("blur", function () {
      setTimeout(close, 120);
    });

    if (toggle) {
      toggle.addEventListener("mousedown", function (e) {
        e.preventDefault();
        if (isOpen) {
          close();
        } else {
          input.focus();
          open(true);
        }
      });
    }

    return {
      setByModel: function (modelName) {
        var found = items.find(function (it) { return it.model === modelName; });
        if (found) {
          selected = found;
          input.value = itemLabel(found);
          opts.onChange(found);
        }
      },
      getSelected: function () { return selected; }
    };
  }

  function init() {
    var root = document.getElementById("bn-app");
    if (!root) return;

    var state = {
      cpu: CPUS.find(function (c) { return c.model === "Ryzen 5 5600"; }) || CPUS[0],
      gpu: GPUS.find(function (g) { return g.model === "RTX 4060 Ti"; }) || GPUS[0],
      resolution: "1080p",
      useCase: "oyun"
    };

    var elPercent = document.getElementById("bn-percent");
    var elVerdict = document.getElementById("bn-verdict");
    var elTier = document.getElementById("bn-tier");
    var elExplain = document.getElementById("bn-explain");
    var elSuggest = document.getElementById("bn-suggest");
    var elCpuBar = document.getElementById("bn-cpu-bar");
    var elGpuBar = document.getElementById("bn-gpu-bar");
    var elCpuVal = document.getElementById("bn-cpu-val");
    var elGpuVal = document.getElementById("bn-gpu-val");
    var elCpuSpec = document.getElementById("bn-cpu-spec");
    var elGpuSpec = document.getElementById("bn-gpu-spec");
    var elHeat = document.getElementById("bn-heatmap");
    var elResultBox = document.getElementById("bn-result");

    function render() {
      var res = formatSummary(state.cpu, state.gpu, state.resolution, state.useCase);
      elPercent.textContent = "~%" + res.core.percent;
      elVerdict.textContent = res.verdict;
      elVerdict.className = "bn-badge is-" + res.core.tone;
      elResultBox.setAttribute("data-tone", res.core.tone);
      elTier.textContent = res.core.tierLabel;
      elExplain.textContent = res.explanation;
      elSuggest.textContent = res.suggestion;

      var maxEff = Math.max(res.core.cpuEff, res.core.gpuEff, 1);
      var cpuPct = Math.max(12, Math.round((res.core.cpuEff / maxEff) * 100));
      var gpuPct = Math.max(12, Math.round((res.core.gpuEff / maxEff) * 100));
      elCpuBar.style.width = cpuPct + "%";
      elCpuBar.style.backgroundColor = "var(--navy)";
      elGpuBar.style.width = gpuPct + "%";
      elGpuBar.style.backgroundColor = "var(--amber-fill)";
      elCpuBar.className = "bn-bar-fill" + (res.core.limitingSide === "İşlemci" ? " is-limit" : "");
      elGpuBar.className = "bn-bar-fill" + (res.core.limitingSide === "Ekran kartı" ? " is-limit" : "");

      elCpuVal.textContent = state.cpu.model + " · Skor " + state.cpu.score + "/100";
      elGpuVal.textContent = state.gpu.model + " · Skor " + state.gpu.score + "/100";

      elCpuSpec.textContent = state.cpu.socket + " · " + state.cpu.tdp + " W TDP";
      elGpuSpec.textContent = state.gpu.vram + " GB VRAM · " + state.gpu.tdp + " W" + (state.gpu.psu ? " · Önerilen " + state.gpu.psu + " W PSU" : "");

      elHeat.innerHTML = "";
      res.heatmap.forEach(function (cell) {
        var div = document.createElement("div");
        div.className = "bn-heat-cell is-" + cell.tone + (cell.res === state.resolution ? " is-current" : "");
        div.innerHTML =
          "<span class='bn-heat-res'>" + cell.res + "</span>" +
          "<strong class='bn-heat-pct'>~%" + cell.percent + "</strong>" +
          "<span class='bn-heat-side'>" + cell.limitingSide + "</span>";
        elHeat.appendChild(div);
      });
    }

    var cpuBox = createCombobox({
      kind: "cpu",
      inputId: "bn-cpu-input",
      listId: "bn-cpu-list",
      toggleId: "bn-cpu-toggle",
      items: CPUS,
      initial: state.cpu,
      onChange: function (item) {
        state.cpu = item;
        render();
      }
    });

    var gpuBox = createCombobox({
      kind: "gpu",
      inputId: "bn-gpu-input",
      listId: "bn-gpu-list",
      toggleId: "bn-gpu-toggle",
      items: GPUS,
      initial: state.gpu,
      onChange: function (item) {
        state.gpu = item;
        render();
      }
    });

    root.querySelectorAll("[data-res]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.resolution = btn.getAttribute("data-res");
        root.querySelectorAll("[data-res]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        render();
      });
    });

    root.querySelectorAll("[data-use]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        state.useCase = btn.getAttribute("data-use");
        root.querySelectorAll("[data-use]").forEach(function (b) {
          var active = b === btn;
          b.classList.toggle("is-active", active);
          b.setAttribute("aria-pressed", active ? "true" : "false");
        });
        render();
      });
    });

    root.querySelectorAll("[data-preset-cpu]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var c = btn.getAttribute("data-preset-cpu");
        var g = btn.getAttribute("data-preset-gpu");
        var r = btn.getAttribute("data-preset-res");
        if (r) {
          state.resolution = r;
          root.querySelectorAll("[data-res]").forEach(function (b) {
            var active = b.getAttribute("data-res") === r;
            b.classList.toggle("is-active", active);
            b.setAttribute("aria-pressed", active ? "true" : "false");
          });
        }
        if (cpuBox) cpuBox.setByModel(c);
        if (gpuBox) gpuBox.setByModel(g);
      });
    });

    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
