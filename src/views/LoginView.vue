<template>
  <div class="form_container">
    <div class="form_content">
      <h4>Authorization</h4>
      <Form :validation-schema="validationSchema" @submit="onSubmit">
        <div class="form_field">
          <div class="form_elem">
            <label>Login</label>
            <Field name="login" v-model="form.login" class="form_input"/>
            <ErrorMessage name="login" class="error_text"/>
          </div>
          <div class="form_elem">
            <label>Password</label>
            <Field name="password" v-model="form.password" class="form_input"/>
            <ErrorMessage name="password" class="error_text"/>
          </div>
          <button type="submit" class="sbm_btn">Submit</button>
          <p v-if="error" class="error_text">{{ error }}</p>
        </div>
      </Form>
    </div>
  </div>
</template>
  
<script>
import { validationSchema } from '../ValidationRules'; 
import { ErrorMessage, Field, Form } from 'vee-validate';

export default {
  components: { Field, ErrorMessage, Form },
  data() {
    return {
      validationSchema,
      form: {
        login: '',
        password: '',
      },
      error: '' 
    };
  },
  methods: {
    onSubmit() {
      this.tryLogin();
    },
    tryLogin() {
      fetch('https://dummyjson.com/user/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          username: this.form.login,
          password: this.form.password,
        }),
      })
      .then(data => {
        localStorage.setItem('token', data.accessToken); 
        this.$router.push('/profile'); 
      })
      .catch(err => {
        this.error = err.message; 
      });
    }
  }
};
</script>
    
    
<style scoped>

.form_container {
  display: flex;
  justify-content: center; 
  align-items: center;
  min-height: 70vh;
}

.form_content{
  height: 277px;
  width: 335px;
  margin: 10px;
  padding: 10px;
  gap: 10px;
  border-radius: 10px;
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.18);
  position: relative;
}

.form_elem{
  display: flex;
  flex-direction: column;
  margin: 10px;
  margin-left: 25%;
  padding: 10px;
  gap: 5px;
  color: rgba(0, 0, 0, 0.600);
}

.form_input{
  width: 152px;
  height: 29px;
  border-radius: 10px;
  border: none;
  box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.18);
  
}

.sbm_btn{
  background-color: white;
  border: none;
  font-size: 14px;
  color: rgba(0, 0, 0, 0.600);
  margin-left: 43%;
  cursor: pointer;
}

.error_text {
  position: absolute;
  font-weight: 600;
  top: 30px;
  right: 13px;
  color: #FF0000;
}

</style>