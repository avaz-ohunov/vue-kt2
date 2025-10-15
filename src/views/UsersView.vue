<template>
    <div>
      <ul class="users_content">
        <li
          v-for="item in users"
          :key="item.id"
          class="user_item"
          @click="goToProfile(item.id)"
        >
          <h4>{{ item.firstName }} {{ item.lastName }} {{ item.maidenName }}</h4>
          <p>{{ item.email }}</p>
        </li>
      </ul>
    </div>
  </template>
  
  <script>
  export default {
    data() {
      return {
        users: []
      }
    },
    methods: {
      goToProfile(id) {
        this.$router.push('/profile/' + id);
      }
    },
    mounted() {
      fetch('https://dummyjson.com/users')
        .then(res => res.json())
        .then(data => {
          this.users = data.users;
        })
        .catch(error => console.error('Ошибка при получении данных:', error));
    }
  }
  </script>



<style scoped>

.users_content {
  list-style-type: none; 
  padding: 0;
  margin: 30px 0;
  display: flex; 
  flex-direction: column; 
  align-items: center; 
  gap: 15px;
}

.user_item {
  display: flex;
  justify-content: space-between; 
  align-items: flex-start;
  width: 402px; 
  padding: 15px 20px;
  border-radius: 10px;
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.18);
  cursor: pointer; 
  transition: all 0.3s ease; 
  background: white;
  border: 1px solid transparent;
}

.user_item:hover {
  background-color: #f8f9fa;
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.2);
  border-color: #e9ecef;
  transform: translateY(-2px);
}

.user_item h4 {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 16px;
  font-weight: 600;
  color: #000;
  margin: 0 0 5px 0;
  line-height: 1.3;
}

.user_item p {
  font-family: Arial, Helvetica, sans-serif;
  font-size: 14px;
  font-weight: 400;
  color: #666;
  margin: 0;
  line-height: 1.3;
}

</style>