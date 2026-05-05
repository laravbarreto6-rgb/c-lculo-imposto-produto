const form = document.getElementById("formProduto");
const lista = document.getElementById("lista");

const impostos = {
    1: 0,
    2: 0.08,
    3: 0.10,
    4: 0.12,
    5: 0.17
};

form.addEventListener("submit", function(e) {
    e.preventDefault();

    const nome = document.getElementById("nome").value;
    const valor = parseFloat(document.getElementById("valor").value);
    const unidade = document.getElementById("unidade").value;
    const tipoSelecionado = document.querySelector('input[name="tipo"]:checked');

    if (!nome || !valor || !unidade || !tipoSelecionado) {
        alert("Preencha todos os campos!");
        return;
    }

    const tipo = tipoSelecionado.value;

    const item = document.createElement("div");
    item.classList.add("item");

    if (tipo == 1) item.classList.add("isento");

    item.innerHTML = `
        <div class="item-header">
            <div>
                <strong>${nome}</strong><br>
                <small>R$ ${valor.toFixed(2)} / ${unidade}</small>
            </div>
            <button class="remover">Excluir</button>
        </div>

        <div class="item-body">
            <div>
                Qtd:
                <input type="number" value="0" min="0" class="qtd">
            </div>

            <div>Total: R$ <span class="total">0.00</span></div>
            <div>Imposto: R$ <span class="imposto">0.00</span></div>
            <div>Final: R$ <span class="final">0.00</span></div>
        </div>
    `;

    const qtdInput = item.querySelector(".qtd");
    const totalEl = item.querySelector(".total");
    const impostoEl = item.querySelector(".imposto");
    const finalEl = item.querySelector(".final");

    qtdInput.addEventListener("input", () => {
        const qtd = parseFloat(qtdInput.value) || 0;

        const total = qtd * valor;
        const imposto = total * impostos[tipo];
        const final = total + imposto;

        totalEl.textContent = total.toFixed(2);
        impostoEl.textContent = imposto.toFixed(2);
        finalEl.textContent = final.toFixed(2);
    });

    item.querySelector(".remover").addEventListener("click", () => {
        item.remove();
    });

    lista.appendChild(item);
    form.reset();
});