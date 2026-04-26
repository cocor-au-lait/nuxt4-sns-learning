<script setup lang="ts">
const { posts, isLoading, fetchError, refresh, addPost, isPosting, postError, toggleLike } = usePosts()

const newPostContent = ref('')

const submitPost = () => {
  if (!newPostContent.value.trim()) return
  addPost(newPostContent.value)
  newPostContent.value = ''
}
</script>

<template>
  <div class="max-w-xl mx-auto py-8 px-4">
    <h1 class="text-2xl font-bold mb-6">
      タイムライン
    </h1>

    <!-- 投稿フォーム -->
    <div class="border border-gray-200 rounded-xl p-4 mb-6 shadow-sm">
      <p v-if="postError" class="text-xs text-red-500 mb-2">
        投稿に失敗しました。
      </p>
      <textarea
        v-model="newPostContent"
        placeholder="いまどうしてる？"
        rows="3"
        class="w-full resize-none text-sm outline-none placeholder-gray-400"
      />
      <div class="flex justify-end mt-2">
        <button
          :disabled="!newPostContent.trim() || isPosting"
          class="bg-blue-500 hover:bg-blue-600 disabled:opacity-40 text-white text-sm font-semibold px-4 py-1.5 rounded-full transition"
          @click="submitPost"
        >
          {{ isPosting ? '投稿中...' : '投稿' }}
        </button>
      </div>
    </div>

    <!-- ローディング -->
    <div v-if="isLoading" class="text-center text-gray-400 py-12">
      読み込み中...
    </div>

    <!-- フェッチエラー -->
    <div v-else-if="fetchError" class="text-center text-red-500 py-12">
      {{ fetchError.message }}
      <button class="block mx-auto mt-2 text-blue-500 text-sm" @click="refresh">
        再試行
      </button>
    </div>

    <!-- 投稿リスト -->
    <ul v-else class="space-y-4">
      <li
        v-for="post in posts"
        :key="post.id"
        class="border border-gray-200 rounded-xl p-4 shadow-sm"
      >
        <p class="text-sm text-gray-800 whitespace-pre-wrap">{{ post.content }}</p>
        <div class="flex items-center gap-4 mt-3 text-xs text-gray-400">
          <button
            class="flex items-center gap-1 transition"
            :class="post.isLiked ? 'text-red-500' : 'hover:text-red-400'"
            @click="toggleLike(post.id)"
          >
            {{ post.isLiked ? '♥' : '♡' }} {{ post.likeCount }}
          </button>
          <span>💬 {{ post.replyCount }}</span>
          <span class="ml-auto">{{ new Date(post.createdAt).toLocaleString('ja-JP') }}</span>
        </div>
      </li>
    </ul>
  </div>
</template>
