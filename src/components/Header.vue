<template>
 <header>
        <nav class="menu">
            <RouterLink to="/"><li>Home</li></RouterLink>
            <RouterLink to="/users"><li>Users</li></RouterLink>
            <RouterLink to="/login"><li>Profile</li></RouterLink>
        </nav>
    </header>
</template>

<script>
import { RouterLink } from 'vue-router';
export default{

}
</script>

<style scoped>

header {
    display: flex;
    justify-content: flex-end;
    padding: 25px 120px;
    max-width: 1200px;
    margin: 0 auto;
}

.menu {
    display: flex;
    align-items: center;
    gap: 33px;
    list-style-type: none;
    font-size: 20px;
    font-family: Arial, Helvetica, sans-serif;
    margin: 0;
    padding: 0;
}

.menu li {
    text-decoration: none;
}

.menu a {
    text-decoration: none;
    color: #000;
    font-weight: 600;
    transition: color 0.3s ease;
}

</style>