<script type="text/javascript">
    // 定义一些公共的属性和方法
    const httpUrl = 'http://127.0.0.1:8080/'
    var ast_data
    var cc_data
    function commonFun() {
        console.log("公共方法")
    }
    // 暴露出这些属性和方法
    export default {
        httpUrl,
        commonFun,
        ast_data,
        cc_data
    }
</script>