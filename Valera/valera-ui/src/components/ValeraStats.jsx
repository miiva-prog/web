export default function ValeraStats({ valera }) {
    return (
        <div className="mb-4">
            <h3>Параметры</h3>
            <p>Здоровье: {valera.health}</p>
            <p>Мана: {valera.mana}</p>
            <p>Жизнерадостность: {valera.cheerfulness}</p>
            <p>Усталость: {valera.tiredness}</p>
            <p>Деньги: {valera.cash}</p>
        </div>
    );
}
