<template>
  <section class="main">
    <div class="content">
      <h1>Home page</h1>
      <h2>Amet minim mollit non deserunt ullamco est sit aliqua dolor do amet sint.
        Velit officia consequat duis enim velit mollit.
        Exercitation veniam consequat sunt nostrud amet.</h2>
        <button @click="goToLogin" class="aut_Btn">Authorization</button>
    </div>
    <img :src="toolImg" class="logo"/>
  </section>
</template>

<script>
import toolsImg from "../assets/tools.png"

export default {
  methods: {
    goToLogin() {
      this.$router.push('/login')
    }
  },
  data() {
    return {
      toolImg: toolsImg
    }
  }
}
</script>


<style scoped>

.main {
  margin: 100px 0 70px 0;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: Arial, Helvetica, sans-serif;
  gap: 100px;
  max-width: 900px;
  margin-left: auto;
  margin-right: auto;
}

.content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  max-width: 500px;
}

.main h2 {
  font-size: 16px;
  font-weight: 400;
  line-height: 1.6;
  margin: 20px 0;
  color: #666;
}

.main h1 {
  font-size: 44px;
  font-weight: 700;
  margin: 0;
  line-height: 1.2;
}

.main button {
  background-color: #FF6464;
  border: none;
  border-radius: 2px;
  width: 208px;
  font-family: Arial, Helvetica, sans-serif;
  font-size: 20px;
  color: white;
  height: 47px;
  margin-top: 30px;
  cursor: pointer;
  font-weight: 500;
}

.image {
  width: 243px;
  height: 243px;
  border-radius: 50%;
  object-fit: cover;
  box-shadow: 0 4px 10px rgba(0,0,0,0.1);
}

.authorization-section {
  background-color: #f8f9fa;
  padding: 40px 0;
  text-align: center;
  margin-top: 50px;
}

.copyright {
  text-align: center;
  padding: 20px 0;
  color: #666;
  font-size: 14px;
  margin-top: 50px;
}

</style>
