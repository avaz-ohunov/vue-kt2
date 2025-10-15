<template>
    <footer>
        <div class="img">
            <img src="/src/assets/fb.png" alt="" />
            <img src="/src/assets/insta.png" alt="" />
            <img src="/src/assets/Group.png" alt="" />
            <img src="/src/assets/Linkedin.png" alt=""/>
        </div>
        <h2>Copyright ©2020 All rights reserved</h2>
    </footer>

</template>

<script>
export default{

}
</script>

<style scoped>

footer {
    display: flex;
    flex-direction: column;
    align-items: center;
    padding: 20px;
}

img {
    cursor: pointer;
}

h2 {
    margin-top: 20px;
    text-align: center;
    font-size: 14px;
    font-family: Arial, Helvetica, sans-serif;
    font-weight: 100;
}

.img {
    display: flex;
    gap: 35px;
    justify-content: center;
    padding: 20px;
}

</style>
