<template>
  <v-app>
    <v-app-bar app color="dark" dark>
      <router-link class="white--text text-decoration-none" to="/">
        <v-icon class="mr-4">mdi-pyramid</v-icon>
      </router-link>
      <router-link class="white--text text-decoration-none" to="/">
        <v-toolbar-title>YUANYUBO Studio Official</v-toolbar-title>
      </router-link>
      <v-spacer></v-spacer>

      <div class="hidden-sm-only hidden-xs-only">
        <v-btn-toggle dark group>
          <router-link v-for="(item, i) in items" :key="i" class="white--text text-decoration-none" :to="'/'+item.url">
            <v-btn class="mx-1" group-btn v-text="item.text" text dark></v-btn>
          </router-link>
        </v-btn-toggle>
      </div>

      <v-app-bar-nav-icon class="d-md-none" @click.stop="drawer = !drawer"></v-app-bar-nav-icon>
    </v-app-bar>


    <v-navigation-drawer v-model="drawer" dark fixed right temporary>
      <v-list nav dense>
        <v-list-item-group v-model="group" active-class="grey--text text--lighten-3">

          <div v-for="(item, i) in items" :key="i">
            <router-link class="white--text text-decoration-none" :to="'/'+item.url">
              <v-list-item>
                <v-list-item-icon>
                  <v-icon v-text="item.icon"></v-icon>
                </v-list-item-icon>
                <v-list-item-title class="text-uppercase" v-text="item.text"></v-list-item-title>
              </v-list-item>
            </router-link>
          </div>

        </v-list-item-group>
      </v-list>
    </v-navigation-drawer>



    <v-main>

      <transition mode="out-in">
        <router-view />
      </transition>

      <v-footer padless color="black" class="white--text">
        <v-col class="text-center" cols="12">
          <p class="mb-2">
            <v-btn class="mr-2" icon dark>
              <v-icon dark>mdi-github</v-icon>
            </v-btn>
            <v-btn icon dark>
              <v-icon dark>mdi-email</v-icon>
            </v-btn>
          </p>

          Links：
          <v-menu v-model="menu" bottom right transition="scale-transition" origin="top left">
            <template v-slot:activator="{ on }">
              <a v-on="on">Yuan_Tuo</a>
            </template>
            <v-card width="300">
              <v-list dark class="py-0">
                <v-list-item>
                  <v-list-item-avatar>
                    <v-img src="./assets/Snipaste_2022-02-21_09-53-13.jpg"></v-img>
                  </v-list-item-avatar>
                  <v-list-item-content>
                    <v-list-item-title>Yuan_Tuo</v-list-item-title>
                    <v-list-item-subtitle>本人高三学生党，努力学习中。
                      有一点编程基础和一些小作品。
                      欢迎去我的 Bilibili 主页 和 GitHub 仓库 看看我的作品~</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <a href="https://imwcr.cn/" target="_blank">
                      <v-btn icon>
                        <v-icon>mdi-link-variant</v-icon>
                      </v-btn>
                    </a>
                  </v-list-item-action>
                </v-list-item>
              </v-list>
            </v-card>
          </v-menu>

          /

          <v-menu v-model="menu1" bottom right transition="scale-transition" origin="top left">
            <template v-slot:activator="{ on }">
              <a v-on="on">BurgerStudio</a>
            </template>
            <v-card width="300">
              <v-list dark class="py-0">
                <v-list-item>
                  <v-list-item-avatar>
                    <v-img src="./assets/BGS_LOGO_20210919_WHITE.png"></v-img>
                  </v-list-item-avatar>
                  <v-list-item-content>
                    <v-list-item-title>BurgerStudio</v-list-item-title>
                    <v-list-item-subtitle>https://burgerstudio.github.io/</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <a href="https://burgerstudio.github.io/" target="_blank">
                      <v-btn icon>
                        <v-icon>mdi-link-variant</v-icon>
                      </v-btn>
                    </a>
                  </v-list-item-action>
                </v-list-item>
              </v-list>
            </v-card>
          </v-menu>

          /

          <v-menu v-model="menu2" bottom right transition="scale-transition" origin="top left">
            <template v-slot:activator="{ on }">
              <a v-on="on">无垠</a>
            </template>
            <v-card width="300">
              <v-list dark class="py-0">
                <v-list-item>
                  <v-list-item-avatar>
                    <v-img src="./assets/cropped-touch-1-180x180.png"></v-img>
                  </v-list-item-avatar>
                  <v-list-item-content>
                    <v-list-item-title>无垠</v-list-item-title>
                    <v-list-item-subtitle>飞翔的天空无限大</v-list-item-subtitle>
                  </v-list-item-content>
                  <v-list-item-action>
                    <a href="https://flyhigher.top/" target="_blank">
                      <v-btn icon>
                        <v-icon>mdi-link-variant</v-icon>
                      </v-btn>
                    </a>
                  </v-list-item-action>
                </v-list-item>
              </v-list>
            </v-card>
          </v-menu>

          <br>
          Powered by YUANYUBO © {{ new Date().getFullYear() }}
        </v-col>
      </v-footer>

    </v-main>

  </v-app>
</template>

<script>
  export default {
    data() {
      return {
        drawer: false,
        group: null,
        menu: false,
        menu1: false,
        menu2: false,
        items: [
          { text: 'home', icon: 'mdi-home', url: '' },
          { text: 'project', icon: 'mdi-code-json', url: 'project' },
        ],
      }
    },

    watch: {
      group() {
        this.drawer = false
      },
    },
  }
</script>

<style>
  #app {
    background: #212121;
  }

  .v-enter {
    opacity: 0;
  }

  .v-enter-active {
    transition: 0.5s;
  }

  .v-enter-to {
    opacity: 1;
  }

  .v-leave {
    opacity: 1;
  }

  .v-leave-to {
    opacity: 0;
  }

  .v-leave-active {
    transition: 0.3s;
  }

  .v-list-item {
    margin: 10px 0;
  }
</style>
