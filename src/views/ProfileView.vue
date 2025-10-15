<template>
    <div class="profile">
        <ul class="profile_content">
            <div>
                <h1>My profile</h1>
                <li class="profile_info_elem">
                    <p>Username: {{ usersInfo.userName }}</p>
                </li>
                <li class="profile_info_elem">
                    <p>Name: {{ usersInfo.firstName }}</p>
                </li>
                <li class="profile_info_elem">
                    <p>Lastname: {{ usersInfo.lastName }}</p>
                </li>
                <li class="profile_info_elem">
                    <p>Gender: {{ usersInfo.gender }}</p>
                </li>
                <li class="profile_info_elem">
                    <p>Email: {{ usersInfo.email }}</p>
                </li>
            </div>
            <img :src="usersInfo.image" class="profileImg"/>
        </ul>
    </div>
</template>

<script>
export default {
    props: {
        id: Number
    },
    data() {
        return {
            usersInfo: {
                id: 1,
                firstName: 'Emily',
                lastName: 'Johnson',
                maidenName: 'Smith',
                email: "emily.johnson@x.dummyjson.com",
                gender: 'female',
                userName: 'emilys',
                image: 'https://dummyjson.com/icon/emilys/128'
            }
        }
    },
    mounted() {
        if (!localStorage.getItem('token')) {
            this.$router.push('/login');
            return;
        }
        fetch('https://dummyjson.com/user/me', {
            method: 'GET',
            headers: {
                'Authorization': 'Bearer ' + localStorage.getItem('token'),
            }
        })
        .then(res => {
            if (!res.ok) {
                throw new Error('Network response was not ok');
            }
            return res.json();
        })
        .then(data => {
            this.usersInfo = data;
        })
        .catch(error => console.error('Ошибка получения данных:', error));
    }
}
</script>

<style scoped>

.profile_content {
    display: flex;
    flex-direction: row;
    justify-content: space-around;
    align-items: center;
}

.profile_info_elem {
    display: flex;
    justify-content: space-between;
    align-items: center;
    height: 40px;
    margin: 10px;
    padding: 8px 16px;
    border: none;
    border-radius: 10px;
    box-shadow: 0px 2px 8px 0px rgba(0, 0, 0, 0.18);
}

.profileImg {
    width: 243px;
    height: 243px;
}

</style>

