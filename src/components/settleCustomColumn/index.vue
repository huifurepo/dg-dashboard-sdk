<template>
  <div>
    <el-dialog :show-close="false" title="请选择要展示的列" width="700px" :visible.sync="showDialogFlag" center>
      <el-form ref="form" label-width="10px">
        <el-row>
          <el-col v-bind="$customizedColGrids(24)">
            <el-form-item label="" style="margin-bottom: 0">
              <el-checkbox
                v-model="checkAll"
                :indeterminate="isIndeterminate"
                style="font-weight: 600"
                @change="handleCheckAll"
              >
                全选
              </el-checkbox>
            </el-form-item>
          </el-col>
          <el-col v-bind="$customizedColGrids(24)">
            <el-form-item label="" style="margin-bottom: 0">
              <el-checkbox-group v-model="selectedColumnData" style="line-height: 25px">
                <el-checkbox
                  v-for="item in columnList"
                  :key="item.key"
                  :label="item.key"
                  style="width: 165px"
                  :disabled="defaultSelectedColumn.indexOf(item.key) !== -1"
                  @change="handleCheckedOption"
                >
                  {{ item.name }}
                </el-checkbox>
              </el-checkbox-group>
            </el-form-item>
          </el-col>
        </el-row>
      </el-form>
      <span slot="footer" class="dialog-footer">
        <el-button size="small" @click="closeDialog">关闭</el-button>
        <el-button type="primary" size="small" @click="saveCustomColumn">保存</el-button>
      </span>
    </el-dialog>
  </div>
</template>

<script>
export default {
  name: 'CustomColumn',
  props: {
    //禁止选择的列，默认选中不可取消
    defaultSelectedColumn: {
      type: Array,
      default() {
        return [];
      },
    },
    //所有列
    columnList: {
      type: Array,
      default() {
        return []; //元素格式：{key: '', name: ''}
      },
    },
    //localStorage 中 的key值
    keyName: {
      type: String,
      default: '',
    },
    selectedColumn: {
      type: Array,
      default() {
        return []; //元素格式：{key: '', name: ''}
      },
    },
    useStorage: {
      type: Boolean,
      default: true,
    },
  },
  data() {
    return {
      showDialogFlag: true,
      selectedColumnData: [],
      checkAll: false, //全选
      isIndeterminate: false,
    };
  },
  watch: {
    selectedColumn: {
      deep: true,
      immediate: true,
      handler(newVal) {
        if (newVal) {
          //数组合并去重
          this.selectedColumnData = [...newVal, ...this.defaultSelectedColumn];
          this.selectedColumnData = Array.from(new Set(this.selectedColumnData));

          this.handleCheckedOption();
        }
      },
    },
    showDialogFlag: {
      deep: true,
      immediate: true,
      handler(newVal) {
        if (!newVal) {
          this.closeDialog();
        }
      },
    },
  },
  created() {
    const data = localStorage.getItem(this.keyName);
    if (data && this.useStorage) {
      this.selectedColumnData = JSON.parse(data);
    }
  },
  methods: {
    showDialog() {
      this.showFlag = true;
    },
    closeDialog() {
      this.$emit('closeDialog');
    },
    // eslint-disable-next-line @fone/func-annotation
    saveCustomColumn() {
      const saveStr = this.selectedColumnData.length === 0 ? '' : JSON.stringify(this.selectedColumnData);
      if (this.useStorage) {
        localStorage.setItem(this.keyName, saveStr);
      }
      this.$message({
        type: 'success',
        message: '设置成功',
      });
      this.$emit('update:selectedColumn', this.selectedColumnData);
      this.closeDialog();
    },
    handleCheckAll(val) {
      this.selectedColumnData = [];
      if (val) {
        this.columnList.forEach((item) => {
          this.selectedColumnData.push(item.key);
        });
      } else {
        this.selectedColumnData = this.defaultSelectedColumn;
      }
      this.isIndeterminate = false;
    },
    handleCheckedOption() {
      const checkedCount = this.selectedColumnData.length;
      this.checkAll = checkedCount === this.columnList.length;
      this.isIndeterminate = checkedCount > 0 && checkedCount < this.columnList.length;
    },
  },
};
</script>
