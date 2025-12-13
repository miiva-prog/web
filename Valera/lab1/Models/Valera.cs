namespace lab1.Models
{
    public class Valera
    {
        public string Name { get; set; }
        public int Health { get; private set; }
        public int Mana { get; private set; }
        public int Cheerfulness { get; private set; }
        public int Tiredness { get; private set; }
        public int Cash { get; private set; }
        public int Id { get; set; }
        public int OwnerId { get; set; }

        public Valera()
        {
            Name = "Valera";
            Health = 100;
            Mana = 0;
            Cheerfulness = 0;
            Tiredness = 0;
            Cash = 0;
        }

        private int Clamp(int value, int min, int max)
        {
            if (value < min) return min;
            if (value > max) return max;
            return value;
        }

        public bool GoToWork()
        {
            if (Mana >= 50 || Tiredness >= 10)
                return false;

            Cheerfulness = Clamp(Cheerfulness - 5, -10, 10);
            Mana = Clamp(Mana - 30, 0, 100);
            Cash += 100;
            Tiredness = Clamp(Tiredness + 70, 0, 100);

            return true;
        }

        public void EnjoyNature()
        {
            Cheerfulness = Clamp(Cheerfulness + 1, -10, 10);
            Mana = Clamp(Mana - 10, 0, 100);
            Tiredness = Clamp(Tiredness + 10, 0, 100);
        }

        public void DrinkWine()
        {
            Cheerfulness = Clamp(Cheerfulness - 1, -10, 10);
            Mana = Clamp(Mana + 30, 0, 100);
            Tiredness = Clamp(Tiredness + 10, 0, 100);
            Health = Clamp(Health - 5, 0, 100);
            Cash = Math.Max(Cash - 20, 0);
        }

        public void GoToBar()
        {
            Cheerfulness = Clamp(Cheerfulness + 1, -10, 10);
            Mana = Clamp(Mana + 60, 0, 100);
            Tiredness = Clamp(Tiredness + 40, 0, 100);
            Health = Clamp(Health - 10, 0, 100);
            Cash = Math.Max(Cash - 100, 0);
        }

        public void DrinkWithMarginals()
        {
            Cheerfulness = Clamp(Cheerfulness + 5, -10, 10);
            Health = Clamp(Health - 80, 0, 100);
            Mana = Clamp(Mana + 90, 0, 100);
            Tiredness = Clamp(Tiredness + 80, 0, 100);
            Cash = Math.Max(Cash - 150, 0);
        }

        public void SingInMetro()
        {
            Cheerfulness = Clamp(Cheerfulness + 1, -10, 10);
            Mana = Clamp(Mana + 10, 0, 100);
            Cash += 10;

            if (Mana > 40 && Mana < 70)
                Cash += 50;

            Tiredness = Clamp(Tiredness + 20, 0, 100);
        }

        public void Sleep()
        {
            if (Mana < 30)
                Health = Clamp(Health + 90, 0, 100);

            if (Mana > 70)
                Cheerfulness = Clamp(Cheerfulness - 3, -10, 10);

            Mana = Clamp(Mana - 50, 0, 100);
            Tiredness = Clamp(Tiredness - 70, 0, 100);
        }
    }
}