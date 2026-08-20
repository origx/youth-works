<template>
  <v-container class="px-8 center-p"><br>
    <h1 class="white--text text-h3 mt-12">Project</h1>
    <p class="text-subtitle-1 mt-4  color-158">👋 Hi，看这里! <br>这个页面将会展示一些<strong
        class="font-weight-black">我制作的项目</strong>, <br>包括平面设计（大多由Adobe全家桶完成），3d项目（使用 blender 或者其他三维软件完成），在 GitHub
      上的前端工程。<br>希望你能喜欢它们！</p>
    <v-alert color="#2A3B4D" dark class="my-10" dense>
      这里有一些标签，点击即可跳转到对应标题：
      <v-chip close-icon="mdi-delete" outlined>3D Project</v-chip> 
      <v-chip close-icon="mdi-delete" outlined>Github Project</v-chip>
    </v-alert>

    <h1 class="white--text text-h4 mt-6">3D Project</h1>
    <p class="text-subtitle-1 my-2 color-158">
      下面是我制作的 3d 模型，几乎全部用 blender 制作，技术较菜，希望你能喜欢。
    </p>
    <v-img class="rounded-lg mb-5" lazy-src="../assets/p-3d-1.png" src="../assets/p-3d-1.png"></v-img>
    <v-img class="rounded-lg mb-5" lazy-src="../assets/p-3d-2.png" src="../assets/p-3d-2.png"></v-img>
    <v-img class="rounded-lg" lazy-src="../assets/p-3d-3.jpg" src="../assets/p-3d-3.jpg"></v-img>
    <h1 class="white--text text-h4 mt-10">Github Project</h1>
    <p class="text-subtitle-1 mt-3 mb-5 color-158">如果你赞赏它，请在 Github 上给我一个 🌟 。</p>
    <v-row class="mb-10">
      <v-col cols="12" sm="6" v-for="(item, i) in items" :key="i">

        <a target="_blank" class="text-decoration-none" :href="'https://github.com/Offline2008/'+item.name">
          <v-card v-ripple class="mx-auto rounded-lg px-3 py-2" dark color="grey darken-3">
            <v-list-item three-line>
              <v-list-item-content>
                <div class="text-overline mb-2">github.com/Offline2008</div>
                <v-list-item-title class="text-h5 mb-1" v-text="item.name"></v-list-item-title>
                <v-list-item-subtitle class="text-truncate" v-text="item.text"></v-list-item-subtitle>
              </v-list-item-content>
              <v-list-item-avatar tile size="50">
                <svg fill="#fff" height="32" aria-hidden="true" viewBox="0 0 16 16" version="1.1" width="32"
                  data-view-component="true" color="#ffffff">
                  <path fill-rule="evenodd"
                    d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z">
                  </path>
                </svg>
              </v-list-item-avatar>
            </v-list-item>


          </v-card>
        </a>
      </v-col>

    </v-row>
  </v-container>
</template>

<script>
  export default {
    data: () => ({
      items: [
        { name: 'YUANYUBO-Website', text: '个人网站码源。只用到了 Vue。' },
        { name: 'drive', text: 'OneDrive 目录树' },
        { name: 'ComicWorld', text: '一个漫画网站，前端：html；后端：express' },
        { name: 'Guestbook', text: '一个使用php制作的留言板' },
        { name: 'Offline2008.github.io', text: 'Github Pages 个人网站' },
        { name: 'blog', text: '[错误：无法获取仓库信息]' },
        { name: 'Offline2008', text: 'Offline2008 is a ✨special ✨ repository that you can use to add a README.md to your GitHub profile. Make sure it’s public and initialize it with a README to get started.' },
      ],
    }),
  }
</script>

<style>
  .center-p {
    width: 100%;
    max-width: 800px;
    margin: 0 auto;
  }
</style>