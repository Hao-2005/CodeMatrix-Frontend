<template>

  <el-tabs v-model="activeName" @tab-click="handleClick">
    <!--计算UFC页面-->
    <el-tab-pane label="计算UFC" name="first">
      <div>
        <el-table :data="tabledatas" border>
          <el-table-column label="请在表格中填入对应的个数">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show=false v-model="scope.row.tab1"></el-input>
              <span v-show=true>{{ scope.row.tab1 }}</span>
            </template>
          </el-table-column>
          <el-table-column label="简单">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show="scope.row.show" v-model="scope.row.simple"></el-input>
              <span v-show="!scope.row.show">{{ scope.row.simple }}</span>
            </template>
          </el-table-column>
          <el-table-column label="一般">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show="scope.row.show" v-model="scope.row.common"></el-input>
              <span v-show="!scope.row.show">{{ scope.row.common }}</span>
            </template>
          </el-table-column>
          <el-table-column label="复杂">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show="scope.row.show" v-model="scope.row.complex"></el-input>
              <span v-show="!scope.row.show">{{ scope.row.complex }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button @click="scope.row.show =true">编辑</el-button>
              <el-button @click="getUFC(scope.row)">保存</el-button>
            </template>
          </el-table-column>
        </el-table>

        <!--结果展示框-->
        <el-descriptions class="margin-top" title="计算结果" :column="3" :size="size" border>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              UFC
            </template>
            {{ UFC }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              VAF
            </template>
            {{ VAF }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              FP
            </template>
            {{ FP }}
          </el-descriptions-item>


      </div>

    </el-tab-pane>
    <!--VAF页面-->
    <el-tab-pane label="计算VAF" name="second">
      <div>
        <el-table :data="tabledatas_VAF" border>
          <el-table-column label="序号">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show=false v-model="scope.row.tab1"></el-input>
              <span v-show=true>{{ scope.row.tab1 }}</span>
            </template>
          </el-table-column>
          <el-table-column label="技术复杂性因素">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show=false v-model="scope.row.factor"></el-input>
              <span v-show=true>{{ scope.row.factor }}</span>
            </template>
          </el-table-column>
          <el-table-column label="描述">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show=false v-model="scope.row.describe"></el-input>
              <span v-show=true>{{ scope.row.describe }}</span>
            </template>
          </el-table-column>
          <el-table-column label="影响">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show="scope.row.show" v-model="scope.row.number"></el-input>
              <span v-show="!scope.row.show">{{ scope.row.number }}</span>
            </template>
          </el-table-column>
          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button @click="scope.row.show =true">编辑</el-button>
              <el-button @click="getVAF(scope.row)">保存</el-button>
            </template>
          </el-table-column>
        </el-table>


        <el-descriptions class="margin-top" title="计算结果" :column="3" :size="size" border>
          <!--结果展示框-->
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              UFC
            </template>
            {{ UFC }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              VAF
            </template>
            {{ VAF }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              FP
            </template>
            {{ FP }}
          </el-descriptions-item>


      </div>

    </el-tab-pane>
    <el-tab-pane label="计算故事点" name="third">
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
      </div>
      <div>
        <el-table
            :data="functionPointList" border
            style="width: 100%">
          <el-table-column prop="id" label="序号" width="150">
          </el-table-column>
          <el-table-column prop="functionPoint" label="功能点描述" width="300">
          </el-table-column>
          <el-table-column prop="story_point" label="故事点" width="150">
            <template>
              <div class="block" data=props.row>
                <el-slider
                    :step="1"
                    v-model="value2"
                    max="5"
                    show-stops>
                </el-slider>
              </div>
            </template>
          </el-table-column>
          <el-table-column label="操作" width="350">
            <template slot-scope="props">
              <el-button @click="getGSD(props.row)">保存</el-button>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <el-descriptions class="margin-top" title="计算结果" :column="3" :size="size" border>
        <!--结果展示框-->
        <el-descriptions-item>
          <template slot="label">
            <i class="el-icon-location-outline"></i>
            GSD
          </template>
          {{ GSD }}
        </el-descriptions-item>
      </el-descriptions>
    </el-tab-pane>

    <el-tab-pane label="特征点估算" name="forth">
      <div>
        <el-table :data="tabledatas_tzd" border>
          <el-table-column label="请在表格中填入对应的个数">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show=false v-model="scope.row.tab1"></el-input>
              <span v-show=true>{{ scope.row.tab1 }}</span>
            </template>
          </el-table-column>
          <el-table-column label="数量">
            <template slot-scope="scope">
              <el-input placeholder="请输入内容" v-show="scope.row.show" v-model="scope.row.simple"></el-input>
              <span v-show="!scope.row.show">{{ scope.row.simple }}</span>
            </template>
          </el-table-column>

          <el-table-column label="操作">
            <template slot-scope="scope">
              <el-button @click="scope.row.show =true">编辑</el-button>
              <el-button @click="getTZD(scope.row)">保存</el-button>
            </template>
          </el-table-column>
        </el-table>

        <!--结果展示框-->
        <el-descriptions class="margin-top" title="计算结果" :column="3" :size="size" border>

          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              Feature Point
            </template>
            {{ TZD }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              VAF
            </template>
            {{ VAF }}
          </el-descriptions-item>
          <el-descriptions-item>
            <template slot="label">
              <i class="el-icon-location-outline"></i>
              FP
            </template>
            {{ FP }}
          </el-descriptions-item>
        </el-descriptions>
      </div>
    </el-tab-pane>

  </el-tabs>


</template>
<script>
module.exports = {


  data() {
    return {
      // el-upload组件绑定的属性—— :file-list=“fileList”,渲染后fileList[index]是Object类型,而不是后台所需的File类型,
      // 而这个组件已经把对应的File类型存储到了fileList[index].raw这个属性里,直接拿来用就好.
      fileList: [],
      // 不支持多选
      multiple: false,
      formData: "",
      value2: 3,
      UFC: 301,
      VAF: 1.07,
      FP: 322.07,
      GSD: 0,
      TZD: 296.8,
      story_point: [],
      functionPointList: {},
      tabledatas: [
        {tab1: '外部输入', simple: 6, common: 2, complex: 3, show: false}, //这里的show是指是否开启编辑，simple是第一列，common是第二列
        {tab1: '外部输出', simple: 7, common: 7, complex: 0, show: false},
        {tab1: '外部查询', simple: 0, common: 2, complex: 4, show: false},
        {tab1: '外部文件', simple: 5, common: 2, complex: 3, show: false},
        {tab1: '内部文件', simple: 9, common: 0, complex: 2, show: false},
      ],
      tabledatas_VAF: [
        {tab1: 1, factor: "数据通讯", describe: "软件系统的信息交互情况", number: 3, show: false},
        {tab1: 2, factor: "数据分布处理", describe: "软件系统如何处理分布数据", number: 3, show: false},
        {tab1: 3, factor: "系统性能", describe: "用户对系统的响应时间和吞吐量的要求", number: 3, show: false},
        {tab1: 4, factor: "使用配置", describe: "当前硬件平台的使用度", number: 3, show: false},
        {tab1: 5, factor: "事务处理频率", describe: "每日、每周以及每月等的事务处理情况", number: 3, show: false},
        {tab1: 6, factor: "在线数据输入", describe: "在线信息输入的百分比", number: 3, show: false},
        {tab1: 7, factor: "操作便利", describe: "软件系统是否为用户操作提供便利", number: 3, show: false},
        {tab1: 8, factor: "在线更新", describe: "有多少内部逻辑文件通过在线事务更新", number: 3, show: false},
        {tab1: 9, factor: "处理复杂度", describe: "软件系统是否广泛使用逻辑和数学运算", number: 3, show: false},
        {tab1: 10, factor: "复用性", describe: "本软件系统是否为多个应用系统复用", number: 3, show: false},
        {tab1: 11, factor: "安装难易", describe: "本软件系统是否为多个应用系统复用", number: 3, show: false},
        {tab1: 12, factor: "运行维护", describe: "软件系统的启动、备份以及恢复的难易", number: 3, show: false},
        {tab1: 13, factor: "多站点支持", describe: "软件系统是否用于多组织和多站点", number: 3, show: false},
        {tab1: 14, factor: "变更支持", describe: "软件系统对查询、统计以及变更维护的支持", number: 3, show: false},

      ],
      tabledatas_tzd: [
        {tab1: '外部输入', simple: 6, common: 2, complex: 3, show: false}, //这里的show是指是否开启编辑，simple是第一列，common是第二列
        {tab1: '外部输出', simple: 7, common: 7, complex: 0, show: false},
        {tab1: '外部查询', simple: 0, common: 2, complex: 4, show: false},
        {tab1: '外部文件', simple: 5, common: 2, complex: 3, show: false},
        {tab1: '内部文件', simple: 9, common: 0, complex: 2, show: false},
        {tab1: '特征点', simple: 9, common: 0, complex: 2, show: false}
      ],


      activeName: 'first',//标签页默认展示页面

    }
  },
  methods: {
    //计算故事点度量
    getGSD(row) {
      this.functionPointList = row
      for (var i = 0; i < this.functionPointList.length;) {
        console.log(this.functionPointList[i].story_point)
        this.GSD += parseInt(this.functionPointList[i].story_point)
        i++
      }

    },
    //点击上传文件触发的额外事件,清空fileList
    delFile: function () {
      this.fileList = [];
    },
    handleChange: function (file, fileList) {
      this.fileList = fileList;
      // console.log(this.fileList, "sb");
    },
    //自定义上传文件
    uploadFile: function (file) {
      this.formData.append("file", file.file);
      // console.log(file.file, "sb2");
    },
    //删除文件
    handleRemove: function (file, fileList) {
      console.log(file, fileList);
    },
    // 点击文件
    handlePreview: function (file) {
      console.log(file);
    },
    //保存按钮
    onSubmit: function () {
      console.log("保存文件")
      let formData = new FormData();
      formData.append("oomFile", this.fileList[0].raw);//拿到存在fileList的文件存放到formData中
      //下面数据是我自己设置的数据,可自行添加数据到formData(使用键值对方式存储)
      formData.append("title", this.title);
      axios.post("http://localhost:8080/api/StoryPoint/storyPoint", formData, {
        "Content-Type": "multipart/form-data;charset=utf-8"
      })
          .then(res => {
            if (res.data.msg === "success") {
              this.$notify({
                title: '成功',
                message: '提交成功',
                type: 'success',
                duration: 1000
              });
            }
            this.functionPointList = res.data.data
            console.log(this.functionPointList)
            for (var i = 0; i < this.functionPointList.length;) {
              console.log(this.functionPointList[i].story_point)
              this.GSD += parseInt(this.functionPointList[i].story_point)
              i++
            }
          })
    },
    getTZD(row) {
      row.show = false;
      console.log("111111111111111111")
      var url = "http://localhost:8080/api/fp/fep?s1=" + this.tabledatas_tzd[0].simple +
          "&s1=" + this.tabledatas_tzd[1].simple +
          "&s1=" + this.tabledatas_tzd[2].simple +
          "&s1=" + this.tabledatas_tzd[3].simple +
          "&s1=" + this.tabledatas_tzd[4].simple +
          "&s1=" + this.tabledatas_tzd[5].simple
      axios.post(url).then((res) => {

        this.TZD = res.data.data
        this.FP = this.TZD * this.VAF

        console.log(this.UFC)
      })

    },
    //计算UFC
    getUFC(row) {
      console.log("111111111111111111")
      console.log(this.tabledatas[0].simple)

      row.show = false;

      var url = "http://localhost:8080/api/fp/ufc?s=" + this.tabledatas[0].simple + "&s=" + this.tabledatas[0].common + "&s=" + this.tabledatas[0].complex +
          "&s=" + this.tabledatas[1].simple + "&s=" + this.tabledatas[1].common + "&s=" + this.tabledatas[1].complex +
          "&s=" + this.tabledatas[2].simple + "&s=" + this.tabledatas[2].common + "&s=" + this.tabledatas[2].complex +
          "&s=" + this.tabledatas[3].simple + "&s=" + this.tabledatas[3].common + "&s=" + this.tabledatas[3].complex +
          "&s=" + this.tabledatas[4].simple + "&s=" + this.tabledatas[4].common + "&s=" + this.tabledatas[4].complex


      axios.post(url).then((res) => {

        this.UFC = res.data.data
        this.FP = this.UFC * this.VAF

        console.log(this.UFC)


      })
    },
    getVAF(row) {
      console.log("2222222222222222")
      console.log(this.tabledatas[0].number)

      row.show = false;


      var url = "http://localhost:8080/api/fp/vaf?s=" + this.tabledatas_VAF[0].number + "&s=" + this.tabledatas_VAF[1].number + "&s=" + this.tabledatas_VAF[2].number +
          "&s=" + this.tabledatas_VAF[3].number + "&s=" + this.tabledatas_VAF[4].number + "&s=" + this.tabledatas_VAF[5].number +
          "&s=" + this.tabledatas_VAF[6].number + "&s=" + this.tabledatas_VAF[7].number + "&s=" + this.tabledatas_VAF[8].number +
          "&s=" + this.tabledatas_VAF[9].number + "&s=" + this.tabledatas_VAF[10].number + "&s=" + this.tabledatas_VAF[11].number +
          "&s=" + this.tabledatas_VAF[12].number + "&s=" + this.tabledatas_VAF[13].number


      axios.post(url).then((res) => {

        this.VAF = res.data.data
        this.FP = this.UFC * this.VAF

        console.log(this.UFC)


      })
    },
    handleClick(tab, event) {
      console.log(tab, event);
    },

  }


}
</script>
