$("world").innerHTML = build();
momentos();
["cam", "proc", "atras", "p1", "p2", "camilla", "cinta", "ahora", "amin", "f97", "muneco2", "petardos", "y97", "y42", "h1", "h2", "ropa", "histo", "diario", "festa", "lapiz", "loro", "hojaI", "hojaD", "pie", "gR", "gT", "gG", "brazo", "v1", "v2", "pa1", "pa2"].forEach((k) => { E[k] = $(k); if (!E[k]) throw new Error("falta " + k); });
E.ll = Object.fromEntries(FUEGOS.map((id) => [id, [...$(id).querySelectorAll(".ll")]])); E.risa = [...document.querySelectorAll(".risa")]; E.at = [0, 1, 2, 3].map((i) => $("at" + i)); E.g = [0, 1, 2, 3, 4, 5, 6].map((i) => $("g" + i));
E.pet = [...document.querySelectorAll(".pet")]; E.lg = [...document.querySelectorAll(".lg")]; E.notas = M.notas.map((_, i) => $("n" + i));
