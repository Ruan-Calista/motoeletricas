document.querySelector('#form-motos').addEventListener('submit', function(e){
    e.preventDefault();

    const modelo = document.querySelector('#modelo').value;
    const tempo = Number(document.querySelector('#tempo').value);
    const autonomia = Number(document.querySelector('#autonomia').value);
    const kmMes = Number(document.querySelector('#kmMes').value);

    // cálculo do número de carregamentos
    const carregamentos = Math.ceil(kmMes / autonomia);

    // Exemplo de cálculo de gasto
    const custoKwh = 0.82;
    const potenciaCarregador = 5;

    const gastoMes = carregamentos * tempo * potenciaCarregador * custoKwh;

    document.querySelector('#dados-motos').innerHTML += `
        <tr>
            <td>${modelo}</td>
            <td>${tempo}</td>
            <td>${autonomia}</td>
            <td>${kmMes}</td>
            <td>${carregamentos}</td>
            <td>R$ ${gastoMes.toFixed(2)}</td>
        </tr>
    `;

    document.querySelector('#data').textContent =
        new Intl.DateTimeFormat('pt-BR').format(new Date());

    this.reset();
});