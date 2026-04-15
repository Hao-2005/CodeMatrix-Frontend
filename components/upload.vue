<template>
    <div>
  <el-upload class="upload"
                drag 
                 ref="upload"
                 action="string"
                 :file-list="fileList"	
                 :auto-upload="false"	
                 :http-request="uploadFile"	
                 :on-change="handleChange"
                 :on-preview="handlePreview"
                 :on-remove="handleRemove"
                 list-type="file"
                 multiple="multiple">	
                 <i class="el-icon-upload"></i>
            <div class="el-upload__text">
                将文件拖到此处，或<em>点击上传</em>
            </div>
      </el-upload>
    <el-button type="primary" @click="onSubmit" style="display">保存</el-button>
    <a type="primary" href="../sea.html" style="display">去看海</a>
</div>
</template>

<script>
import global from './store.vue'
module.exports = {
    data:function(){
    return{
	// el-upload组件绑定的属性—— :file-list=“fileList”,渲染后fileList[index]是Object类型,而不是后台所需的File类型,
      // 而这个组件已经把对应的File类型存储到了fileList[index].raw这个属性里,直接拿来用就好.
      fileList: [],
      // 不支持多选
      multiple: false,
      formData: "",
    }
},
methods:{
//点击上传文件触发的额外事件,清空fileList
delFile :function () {
      this.fileList = [];
    },
    handleChange :function (file, fileList) {
      this.fileList = fileList;
      // console.log(this.fileList, "sb");
    },
    //自定义上传文件
    uploadFile :function (file) {
      this.formData.append("file", file.file);
      // console.log(file.file, "sb2");
    },
    //删除文件
    handleRemove :function (file, fileList) {
      console.log(file, fileList);
    },
    // 点击文件
    handlePreview :function (file) {
      console.log(file);
    },
    //保存按钮
    onSubmit :function() {
        console.log("保存文件")
        let formData = new FormData();
        formData.append("file", this.fileList[0].raw);//拿到存在fileList的文件存放到formData中
       //下面数据是我自己设置的数据,可自行添加数据到formData(使用键值对方式存储)
        formData.append("title", this.title);
        axios.post("http://localhost:8080/api/uploadFile", formData, {
        "Content-Type": "multipart/form-data;charset=utf-8"
      })
        .then(res => {
          if (res.data === "SUCCESS") {
            this.$notify({
              title: '成功',
              message: '提交成功',
              type: 'success',
              duration: 1000
            });
          }
        })
    }
}
    



}
</script>

<style>

</style>