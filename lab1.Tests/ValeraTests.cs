using Xunit;
using lab1.Models;

namespace lab1.Tests
{
    public class ValeraTests
    {
        [Fact]
        public void NewValera_HasDefaultValues()
        {
            var v = new Valera();

            Assert.Equal(100, v.Health);
            Assert.Equal(0, v.Mana);
            Assert.Equal(0, v.Cheerfulness);
            Assert.Equal(0, v.Tiredness);
            Assert.Equal(0, v.Cash);
        }

        [Fact]
        public void GoToWork_Fails_WhenManaHigh()
        {
            var v = new Valera();

            v.DrinkWine();
            v.DrinkWine();
            Assert.True(v.Mana >= 50);

            var result = v.GoToWork();

            Assert.False(result);
            Assert.Equal(0, v.Cash);
        }

        [Fact]
        public void GoToWork_Fails_WhenTirednessHigh()
        {
            var v = new Valera();

            v.GoToBar();
            v.GoToBar();
            Assert.True(v.Tiredness >= 10);

            var result = v.GoToWork();

            Assert.False(result);
        }

        [Fact]
        public void GoToWork_Succeeds_WhenConditionsOk()
        {
            var v = new Valera();
            var result = v.GoToWork();

            Assert.True(result);
            Assert.Equal(100, v.Cash);
            Assert.Equal(70, v.Tiredness);
            Assert.Equal(-5, v.Cheerfulness);
        }

        [Fact]
        public void DrinkWine_ReducesHealthAndMoney()
        {
            var v = new Valera();

            v.DrinkWine();
            Assert.Equal(95, v.Health);
            Assert.Equal(30, v.Mana);
            Assert.Equal(-1, v.Cheerfulness);
            Assert.Equal(0, v.Cash);
        }

        [Fact]
        public void GoToBar_ChangesStateCorrectly()
        {
            var v = new Valera();

            v.GoToBar();
            Assert.Equal(40, v.Tiredness);
            Assert.Equal(60, v.Mana);
            Assert.Equal(90, v.Health);
            Assert.Equal(0, v.Cash);
        }

        [Fact]
        public void DrinkWithMarginals_IsVeryBad()
        {
            var v = new Valera();

            v.DrinkWithMarginals();
            Assert.Equal(20, v.Health);
            Assert.Equal(90, v.Mana);
            Assert.Equal(80, v.Tiredness);
            Assert.Equal(0, v.Cash);
            Assert.Equal(5, v.Cheerfulness);
        }

        [Fact]
        public void SingInMetro_GivesBonusCash_WhenDrunkEnough()
        {
            var v = new Valera();

            v.DrinkWine();
            v.DrinkWine();
            v.SingInMetro();
            Assert.True(v.Cash <= 60);
        }

        [Fact]
        public void Sleep_HealsWhenSober()
        {
            var v = new Valera();

            v.DrinkWine();
            v.EnjoyNature();
            v.Sleep();
            Assert.Equal(100, v.Health);
            Assert.True(v.Tiredness <= 0);
        }

        [Fact]
        public void Sleep_MakesSad_WhenTooDrunk()
        {
            var v = new Valera();

            v.DrinkWine();
            v.DrinkWine();
            v.DrinkWine();
            v.Sleep();
            Assert.Equal(-6, v.Cheerfulness);
            Assert.Equal(40, v.Mana);
        }
    }
}