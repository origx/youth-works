<template>
  <div class="container px-10 text-md-center white--text container--fluid fill-height">
    <div class="row">
      <div class="col">
        <v-icon class="text-h1" dark>mdi-pyramid</v-icon>
        <div class="text-h2 my-3">YUANYUBO Studio Official</div>
        <h3 class="title mt-3 mb-3">Hi, 这里是 YUANYUBO 的个人网站。</h3>
        <a class="white--text text-decoration-none" href="https://yuanyb.vercel.app">
          <v-btn color="dark" large elevation="10">my blog</v-btn>
        </a>
        <router-link class="white--text text-decoration-none" to="/project">
        <v-btn class="ml-4" outlined large color="white" elevation="10">my project</v-btn>
      </router-link>
      </div>
    </div>
  </div>
</template>

<script>
  export default {
    name: 'Home',
    data: () => ({

    }),
  }
</script>
