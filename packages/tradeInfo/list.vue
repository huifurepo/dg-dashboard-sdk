<template>
  <div class="card-form">
    <el-form ref="queryFormRef" :model="queryForm" :rules="queryFormRules" label-width="180px" label-position="top">
      <el-card class="box-card" shadow="never">
        <el-row type="flex" style="flex-wrap: wrap">
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="交易日期" prop="time_range_for_page">
              <el-date-picker
                ref="datePoint"
                v-model="queryForm.time_range_for_page"
                :picker-options="pickerOptions"
                :default-time="['00:00:00', '23:59:59']"
                type="datetimerange"
                range-separator="至"
                start-placeholder="开始日期"
                end-placeholder="结束日期"
                style="width: 100%"
                size="small"
              />
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <span class="classify">
              <span>服务商商户号</span>
              <span>
                <el-checkbox v-model="queryForm.sub_channel_flag_for_page" size="small">包含下级服务商</el-checkbox>
              </span>
            </span>
            <el-form-item label="">
              <el-input v-model.trim="queryForm.channel_id" placeholder="请输入" size="small" />
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <span class="classify">
              <span>商户</span>
              <span>
                <el-checkbox v-model="queryForm.sub_mer_flag" true-label="Y" false-label="N" size="small"
                  >包含下级商户</el-checkbox
                >
              </span>
            </span>
            <el-form-item label="" class="select-input">
              <el-select
                v-model="queryForm.mer_select_type_for_page"
                style="width: 160px"
                placeholder="请选择"
                size="small"
                @change="merTypeSelectChange"
              >
                <el-option label="商户号" value="id" />
                <el-option label="商户简称" value="name" />
                <el-option label="商户注册名称" value="fullName" />
                <el-option label="总部号" value="chains_id"></el-option>
              </el-select>
              <el-input
                v-show="queryForm.mer_select_type_for_page === 'chains_id'"
                v-model.trim="queryForm.chains_id"
                placeholder="请输入"
                size="small"
              />
              <el-input
                v-show="queryForm.mer_select_type_for_page === 'id'"
                v-model.trim="queryForm.mer_select_val_for_page"
                placeholder="请输入"
                size="small"
              />
              <el-select
                v-show="queryForm.mer_select_type_for_page === 'name'"
                v-model="queryForm.mer_id"
                filterable
                remote
                size="small"
                placeholder="请输入"
                :remote-method="querySearch"
                :loading="queryMerchantsLoading"
                class="merchant-search"
              >
                <template slot="prefix"> <i class="el-icon-search" /></template>
                <el-option v-for="item in merchantOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
              <el-select
                v-show="queryForm.mer_select_type_for_page === 'fullName'"
                v-model="queryForm.mer_id"
                filterable
                remote
                size="small"
                placeholder="请输入"
                :remote-method="querySearch"
                :loading="queryMerchantsLoading"
                class="merchant-search"
              >
                <template slot="prefix"> <i class="el-icon-search" /></template>
                <el-option v-for="item in merchantOptions" :key="item.value" :label="item.label" :value="item.value">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>

          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="所属产品" prop="product_id">
              <el-select
                v-model="queryForm.product_id"
                placeholder="请选择所属产品"
                filterable
                style="width: 100%"
                size="small"
              >
                <el-option
                  v-for="(product, index) in product_list"
                  :key="index"
                  :label="product.product_name"
                  :value="product.product_id"
                >
                  <span style="float: left">{{ product.product_name }}</span>
                  <span style="color: #8492a6; float: right; font-size: 13px">{{ product.product_id }}</span>
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="交易类型">
              <el-select
                v-model="queryForm.trans_major_category"
                placeholder="全部"
                filterable
                style="width: 100%"
                size="small"
              >
                <el-option value="" label="全部" />
                <el-option
                  v-for="item in trans_major_category_list"
                  :key="item.key"
                  :label="item.label"
                  :value="item.key"
                />
              </el-select>
            </el-form-item>
          </el-col>
          <!-- <el-col>
              <el-form-item label="支付方式">
                <el-select v-model="queryForm.pay_type_list" placeholder="全部" filterable style="width: 100%" size="small">
                  <el-option label="全部（不包含余额支付入金）" value="" />
                  <el-option v-for="item in pay_type_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
          </el-col> -->
          <el-col
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="支付方式">
              <el-select
                v-model="queryForm.pay_type_list"
                multiple
                filterable
                default-first-option
                :collapse-tags="queryForm.pay_type_list.length > 2"
                collapse-tags-tooltip
                @change="handleChange"
                style="width: 100%"
                size="small"
                placeholder="全部（不包含余额支付入金）"
                class="custom-select"
              >
                <el-option v-for="item in pay_type_list" :key="item.key" :label="item.label" :value="item.key">
                </el-option>
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            v-show="isSearchMore"
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="交易状态">
              <el-select v-model="queryForm.trans_stat" placeholder="全部" filterable style="width: 100%" size="small">
                <el-option label="全部" value="" />
                <el-option v-for="item in trans_stat_list" :key="item.key" :label="item.label" :value="item.key" />
              </el-select>
            </el-form-item>
          </el-col>
          <el-col
            v-show="isSearchMore"
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="订单号" class="select-input">
              <el-select v-model="queryForm.order_select_for_page" size="small">
                <el-option
                  v-for="item in selectInputOption"
                  :key="item.value"
                  :label="item.label"
                  :value="item.value"
                />
              </el-select>
              <el-input v-model.trim="queryForm.order_val_for_page" placeholder="请输入" size="small" />
            </el-form-item>
          </el-col>
          <el-col
            v-show="isSearchMore"
            class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
            style="padding-left: 12px; padding-right: 12px"
          >
            <el-form-item label="终端号"
              ><el-input v-model.trim="queryForm.devs_id" placeholder="请输入" size="small"
            /></el-form-item>
          </el-col>

          <div class="bottom-search-wrap">
            <el-col
              v-show="isSearchMore"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="是否分账">
                <el-select
                  v-model="queryForm.acct_div_flag"
                  placeholder="全部"
                  filterable
                  style="width: 100%"
                  size="small"
                >
                  <el-option value="" label="全部" />
                  <el-option v-for="item in acct_div_flag_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col
              v-show="isSearchMore"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="交易金额" class="input-input">
                <el-input v-model.trim="queryForm.min_amt" placeholder="最小金额" size="small" />
                <el-input v-model.trim="queryForm.max_amt" placeholder="最大金额" size="small">
                  <span slot="suffix">元</span>
                </el-input>
              </el-form-item>
            </el-col>
            <!-- 【售后】【乔家栅】需求优化 -->
            <!-- <el-col v-show="isSearchMore">
              <el-form-item label="通道类型">
                <el-select
                  v-model="queryForm.channel_type"
                  placeholder="全部"
                  filterable
                  style="width: 100%"
                  size="small"
                >
                  <el-option v-for="item in channel_type_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
            </el-col> -->
            <el-col
              v-show="isSearchMore"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="银行活动手续费补贴">
                <el-select
                  v-model="queryForm.subsidy_flag"
                  placeholder="全部"
                  filterable
                  style="width: 100%"
                  size="small"
                >
                  <el-option value="" label="全部" />
                  <el-option v-for="item in subsidy_flag_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col
              v-show="isSearchMore"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="手续费收取方式">
                <el-select v-model="queryForm.fee_flag" placeholder="全部" filterable style="width: 100%" size="small">
                  <el-option value="" label="全部" />
                  <el-option v-for="item in fee_flag_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col
              v-show="isSearchMore"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="手续费收取类型">
                <el-select
                  v-model="queryForm.fee_rec_type"
                  placeholder="全部"
                  filterable
                  style="width: 100%"
                  size="small"
                >
                  <el-option value="" label="全部" />
                  <el-option v-for="item in fee_rec_type_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col
              v-show="isSearchMore && isShowExtMerId()"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="外部商户号">
                <el-input
                  v-model.trim="queryForm.ext_mer_id"
                  placeholder="请输入外部商户号"
                  size="small"
                  :maxlength="64"
                />
              </el-form-item>
            </el-col>
            <el-col
              v-show="isSearchMore"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="交易完成时间">
                <el-date-picker
                  ref="datePoint"
                  v-model="queryForm.trans_finish_time_for_page"
                  :picker-options="pickerOptions"
                  :default-time="['00:00:00', '23:59:59']"
                  type="datetimerange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  style="width: 100%"
                  size="small"
                />
              </el-form-item>
            </el-col>
            <el-col
              v-show="isSearchMore && isShowBankMode()"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="业务模式">
                <el-select v-model="queryForm.bank_mode" placeholder="全部" filterable style="width: 100%" size="small">
                  <el-option value="" label="全部" />
                  <el-option v-for="item in bank_mode_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col
              v-show="isSearchMore && isShowExtMerId()"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="终端类型">
                <el-select
                  v-model="queryForm.device_type"
                  placeholder="请输入终端类型"
                  filterable
                  clearable
                  style="width: 100%"
                  size="small"
                >
                  <el-option value="ALL_DEVICE_TYPE" label="全部" />
                  <el-option v-for="item in device_type_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
            </el-col>
            <el-col
              v-show="isSearchMore && isShowExtMerId()"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="资金解冻时间" prop="unfreeze_time_range_for_page">
                <el-date-picker
                  ref="datePoint"
                  v-model="queryForm.unfreeze_time_range_for_page"
                  :picker-options="pickerOptions"
                  :default-time="['00:00:00', '23:59:59']"
                  type="datetimerange"
                  range-separator="至"
                  start-placeholder="开始日期"
                  end-placeholder="结束日期"
                  style="width: 100%"
                  size="small"
                />
              </el-form-item>
            </el-col>

            <el-col
              v-show="isSearchMore && isShowExtMerId()"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="资金管控标识">
                <el-select
                  v-model="queryForm.fund_freeze_stat"
                  placeholder="请输入资金管控标识"
                  filterable
                  style="width: 100%"
                  size="small"
                  clearable
                >
                  <el-option v-for="item in unfreeze_list" :key="item.key" :label="item.label" :value="item.key" />
                </el-select>
              </el-form-item>
            </el-col>

            <el-col
              v-show="isSearchMore && isShowExtMerId()"
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item label="终端操作员">
                <el-input
                  v-model.trim="queryForm.mer_oper_id"
                  placeholder="请输入终端操作员"
                  size="small"
                  :maxlength="32"
                />
              </el-form-item>
            </el-col>

            <el-col
              class="el-col el-col-24 el-col-xs-24 el-col-sm-12 el-col-md-12 el-col-lg-8 el-col-xl-6"
              style="padding-left: 12px; padding-right: 12px"
            >
              <el-form-item :label="isSearchMore ? ' ' : ''">
                <el-button class="custom" size="small" @click="resetQueryForm">重置</el-button>
                <el-button class="custom" type="primary" size="small" @click="queryList(1, 10, 'btn')">查询</el-button>
                <div class="arrow-wrap" style="margin-left: 20px" @click="toggleSearchMore()">
                  <span>{{ isSearchMore ? '收起' : '展开' }}</span>
                  <i v-if="!isSearchMore" class="el-icon-arrow-down"></i>
                  <i v-if="isSearchMore" class="el-icon-arrow-up"></i>
                </div>
              </el-form-item>
            </el-col>
          </div>
        </el-row>
      </el-card>
    </el-form>

    <el-card v-if="sum_table_data.length > 0" v-loading="loadingFlagSum" class="box-card" shadow="never">
      <div class="sum-wrap">
        <div class="sum-block">
          <div class="sum-block-title">
            <span>消费成功</span>
            <el-tooltip class="tooltip-class" placement="top" effect="light">
              <div slot="content">
                消费成功金额(元)：总的正向（消费）成功交易订单金额
                <br />
                消费成功手续费：总的正向（消费）成功交易订单手续费金额。注：仅包含交易手续费，未减去后收和补贴部分手续费
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </div>
          <div class="sum-block-info">
            <div>
              <span class="tit">笔数：</span>
              {{ cost_succ_count }}
            </div>
            <div>
              <span class="tit">金额(元)：</span>
              {{ cost_succ_amt }}
            </div>
            <div>
              <span class="tit">总手续费(元)：</span>
              {{ cost_charge_count }}
            </div>
          </div>
        </div>

        <div class="sum-block">
          <div class="sum-block-title">
            <span>退款成功</span>
            <el-tooltip class="tooltip-class" placement="top" effect="light">
              <div slot="content">
                退款成功笔数：总的反向（退款）交易订单笔数
                <br />
                退款成功金额(元)：总的反向（退款）交易实退金额；
                <br />
                退款总手续费(元)：总的反向（退款）交易订单手续费金额；注，当前未减去后收和补贴部分未返还金额
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </div>
          <div class="sum-block-info">
            <div>
              <span class="tit">笔数：</span>
              {{ refund_succ_count }}
            </div>
            <div>
              <span class="tit">金额(元)：</span>
              {{ refund_succ_amt }}
            </div>
            <div>
              <span class="tit">总手续费(元)：</span>
              {{ refund_charge_count }}
            </div>
          </div>
        </div>

        <div class="sum-block">
          <div class="sum-block-title">
            <span>总笔数</span>
            <el-tooltip class="tooltip-class" placement="top" effect="light">
              <div slot="content">总笔数：总的正向交易成功订单笔数+总的反向（退款）交易订单笔数</div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </div>
          <div class="sum-block-info">
            <div>{{ total_succ_count }}</div>
          </div>
        </div>

        <div v-show="isSumMore" class="sum-block">
          <div class="sum-block-title">
            <span>预授权成功</span>
            <el-tooltip class="tooltip-class" placement="top" effect="light">
              <div slot="content">
                预授权成功笔数：总的正向（消费）预授权成功订单交易笔数，不统计在消费成功笔数中
                <br />
                预授权成功金额：总的正向（消费）预授权成功订单交易金额，不统计在消费成功金额中
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </div>
          <div class="sum-block-info">
            <div>
              <span class="tit">笔数：</span>
              {{ cost_pre_auth_succ_count }}
            </div>
            <div>
              <span class="tit">金额(元)：</span>
              {{ cost_pre_auth_succ_amt }}
            </div>
          </div>
        </div>

        <div v-show="isSumMore" class="sum-block">
          <div class="sum-block-title">
            <span>预授权完成成功</span>
            <el-tooltip class="tooltip-class" placement="top" effect="light">
              <div slot="content">
                预授权完成成功笔数：总的正向（消费）预授权完成成功订单交易笔数，统计在消费成功笔数中
                <br />
                预授权完成成功金额：总的正向（消费）预授权完成成功订单交易金额，统计在消费成功金额中
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </div>
          <div class="sum-block-info">
            <div>
              <span class="tit">笔数：</span>
              {{ cost_pre_auth_complete_succ_count }}
            </div>
            <div>
              <span class="tit">金额(元)：</span>
              {{ cost_pre_auth_complete_succ_amt }}
            </div>
          </div>
        </div>

        <div v-show="isSumMore" class="sum-block">
          <div class="sum-block-title">
            <span>预授权撤销成功</span>
            <el-tooltip class="tooltip-class" placement="top" effect="light">
              <div slot="content">
                预授权撤销成功笔数：总的反向（退款）预授权撤销成功订单交易笔数，不统计在退款成功笔数中
                <br />
                预授权撤销成功金额：总的反向（退款）预授权撤销成功订单交易金额，不统计在退款成功金额中
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </div>
          <div class="sum-block-info">
            <div>
              <span class="tit">笔数：</span>
              {{ refund_pre_auth_succ_count }}
            </div>
            <div>
              <span class="tit">金额(元)：</span>
              {{ refund_pre_auth_succ_amt }}
            </div>
          </div>
        </div>

        <div v-show="isSumMore" class="sum-block">
          <div class="sum-block-title">
            <span>预授权完成撤销成功</span>
            <el-tooltip class="tooltip-class" placement="top" effect="light">
              <div slot="content">
                预授权完成撤销成功笔数：总的反向（退款）预授权完成撤销成功订单交易笔数，统计在退款成功笔数中
                <br />
                预授权完成撤销成功金额：总的反向（退款）预授权完成撤销成功订单交易金额，统计在退款成功金额中
              </div>
              <el-button icon="el-icon-info" size="mini" type="text"></el-button>
            </el-tooltip>
          </div>
          <div class="sum-block-info">
            <div>
              <span class="tit">笔数：</span>
              {{ refund_pre_auth_complete_succ_count }}
            </div>
            <div>
              <span class="tit">金额(元)：</span>
              {{ refund_pre_auth_complete_succ_amt }}
            </div>
          </div>
        </div>
      </div>
      <div class="arrow-wrap" @click="toggleSumMore">
        <span>{{ isSumMore ? '收起' : '展开' }}</span>
        <i v-show="!isSumMore" class="el-icon-arrow-down"></i>
        <i v-show="isSumMore" class="el-icon-arrow-up"></i>
      </div>
    </el-card>

    <el-card v-loading="loadingFlag" class="box-card" shadow="never">
      <!-- 查询表格 -->
      <!-- <DynamicTable
        :show-table-cols-alert="showTableColsAlert"
        table-ref="tableRef"
        :index="true"
        :ui-data="uiData"
        :list-data="table_data"
        :list-query="listQuery"
        :status-data="statusData"
        config-key="sercon_trade_info"
        :checked-cols="checkedData"
        @pagination="onQuery"
        @handle-close="closeAlert"
      /> -->
      <div slot="header" style="display: flex; align-items: center; justify-content: space-between">
        <span class="card-title" style="width: 20%">全部记录</span>
        <span>
          <el-button class="custom" type="primary" size="small" @click="showCustomColumn">编辑表格展示项</el-button>
          <!-- <el-button
            class="el-icon-setting custom"
            type="primary"
            size="small"
            @click="showTableColsAlert = !showTableColsAlert"
            >配置表头</el-button
          > -->
          <el-button v-if="listQuery.total > 0" class="custom" size="small" @click="exportExcel">导出</el-button>
          <el-dropdown style="margin-left: 10px">
            <el-button class="custom" size="small">下载</el-button>
            <el-dropdown-menu slot="dropdown">
              <a style="display: block" @click="getElectricRecipeNum()">
                <el-dropdown-item>下载电子小票</el-dropdown-item>
              </a>
              <a style="display: block" @click="jumpElectricRecipePage()">
                <el-dropdown-item>下载电子回单</el-dropdown-item>
              </a>
            </el-dropdown-menu>
          </el-dropdown>
        </span>
      </div>
      <el-table
        :data="table_data"
        style="width: 100%"
        highlight-current-row
        fit
        :header-cell-style="{ background: '#FAFBFC', color: '#333333' }"
      >
        <NormalEmpty slot="empty"></NormalEmpty>
        <el-table-column type="index" :index="table_index" label="序号" min-width="60" />
        <el-table-column
          v-for="item in showColumnList"
          :key="item.label"
          :prop="item.prop"
          :label="item.label"
          :width="item.width"
          :align="item.align"
        >
          <template v-if="item.prop === 'fee_amt'">
            <template slot="header">
              <span>手续费</span>
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content">
                  消费应收手续费：正向（消费）成功交易订单手续费金额-正向（消费）补贴手续费金额-正向（消费）后收手续费金额。注：仅包含交易手续费<br />
                  退款应退手续费(元)：反向（退款）交易订单手续费金额-反向（消费）补贴手续费金额。注：1
                  仅包含交易手续费，2 若为后收或外扣，则手续费为0
                </div>
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
            <template slot-scope="scope">
              <div>
                {{ scope.row.fee_amt }}
              </div>
            </template>
          </template>

          <template v-if="item.prop === 'unionpay_flash_iden'">
            <template slot="header">
              <span>云闪付付款</span>
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content">微信与云闪付支持互联互通，在微信内付款选择云闪付，跳转云闪付完成的交易</div>
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
            <template slot-scope="scope">
              <div>
                {{ scope.row.unionpay_flash_iden }}
              </div>
            </template>
          </template>

          <template slot-scope="scope">
            <template v-if="item.prop === 'trans_stat'">
              <span v-if="scope.row.trans_stat === 'P'" style="color: #faad14">{{
                formatTransStatNew(scope.row)
              }}</span>
              <span v-if="scope.row.trans_stat === 'S'" style="color: #6ccc3c">{{
                formatTransStatNew(scope.row)
              }}</span>
              <span v-if="scope.row.trans_stat === 'F'" style="color: #ff6769">{{
                formatTransStatNew(scope.row)
              }}</span>
              <span v-if="scope.row.trans_stat === 'C'" style="color: #aae81a">{{
                formatTransStatNew(scope.row)
              }}</span>
            </template>
            <template v-else-if="item.prop === 'org_huifu_seq_id' && isJumpRef(scope.row)">
              <el-link type="primary" @click="tradeInfotoTrans(scope.row)">
                {{ scope.row.org_huifu_seq_id }}
              </el-link>
            </template>
            <template v-else-if="item.prop === 'fee_huifu_id'">
              {{ formatAmtFeeAmt(scope.row, scope.row.fee_huifu_id) }}
            </template>
            <template v-else-if="item.prop === 'fee_acct_id'">
              {{ formatAmtFeeAmt(scope.row, scope.row.fee_acct_id) }}
            </template>
            <template v-else>
              {{ itemFormatter(scope.row, scope.column, item) }}
            </template>
          </template>

          <template v-if="item.prop === 'discount_amt'">
            <template slot="header">
              <span>优惠金额(元)</span>
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content">仅支持部分地区的银联二维码和刷卡交易</div>
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </template>

          <template v-if="item.prop === 'pay_amt'">
            <template slot="header">
              <span>实付金额(元)</span>
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content">仅支持部分地区的银联二维码和刷卡交易</div>
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </template>
          <template v-if="item.prop === 'request_source'">
            <template slot="header">
              <span>交易来源</span>
              <el-tooltip class="tooltip-class" placement="top">
                <div slot="content">区分是否从终端发起的退款交易</div>
                <el-button icon="el-icon-info" size="mini" type="text"></el-button>
              </el-tooltip>
            </template>
          </template>
        </el-table-column>

        <el-table-column label="操作" width="60px" fixed="right">
          <template slot-scope="scope">
            <el-button size="mini" type="text" @click="tradeInfo(scope.row)">详情</el-button>
          </template>
        </el-table-column>
      </el-table>
      <div class="page-wrap">
        <el-pagination
          background
          layout="total, prev, pager, next"
          :current-page.sync="queryForm.page_number"
          :total="total_count"
          :page-size.sync="queryForm.page_size"
          @prev-click="handleNumChange"
          @next-click="handleNumChange"
          @current-change="handleNumChange"
        />
      </div>
    </el-card>

    <el-drawer :visible.sync="showTradeInfoFlag" :destroy-on-close="true" direction="rtl" center size="80%">
      <div slot="title" style="padding: 15px 0px 0px 6px">
        <el-button
          v-if="showRecipeBtn"
          type="text"
          class="title-btn"
          @click="
            () => {
              showRecipeDialog = true;
            }
          "
          >电子签购单</el-button
        >
        <div style="text-align: center">{{ info_title }}</div>
      </div>
      <div style="margin: 20px 0px 0px 25px">
        <TradeCostInfo
          v-if="showTradeInfoFlag && info_flag === 'cost'"
          :props-info-query-condition="info_query_condition"
          :props-trans-major-category-list="trans_major_category_list"
          :props-acct-div-flag-list="acct_div_flag_list"
          :props-pay-type-list="pay_type_list"
          :props-trans-stat-list="trans_stat_new_list"
          :props-fee-flag-list="fee_flag_list"
          :props-fee-rec-type-list="fee_rec_type_list"
          :props-subsidy-flag-list="subsidy_flag_list"
          :props-dc-type-list="dc_type_list"
          :show-recipe-dialog="showRecipeDialog"
          @closeInfoDialog="showTradeInfoFlag = false"
          @closeReceiptDialog="showRecipeDialog = false"
          @getDetail="getRowDetailInfo"
          @costDivideAccountDetai="costDivideAccountDetailHandle"
        />
        <TradeRefundInfo
          v-if="showTradeInfoFlag && info_flag === 'refund'"
          :props-info-query-condition="info_query_condition"
          :props-trans-major-category-list="trans_major_category_list"
          :props-acct-div-flag-list="acct_div_flag_list"
          :props-pay-type-list="pay_type_list"
          :props-trans-stat-list="trans_stat_new_list"
          :props-fee-flag-list="fee_flag_list"
          :props-fee-rec-type-list="fee_rec_type_list"
          :props-subsidy-flag-list="subsidy_flag_list"
          :props-dc-type-list="dc_type_list"
          :show-recipe-dialog="showRecipeDialog"
          @closeInfoDialog="showTradeInfoFlag = false"
          @closeReceiptDialog="showRecipeDialog = false"
          @getDetail="getRowDetailInfo"
          @refundDivideAccountDetail="refundDivideAccountDetailHandle"
        />
      </div>
    </el-drawer>

    <!-- <CustomColumn
      v-if="showCustomColumnFlag"
      :key-name="customColumnKeyName"
      :selected-column.sync="selectedColumn"
      :column-list="allColumn"
      :default-selected-column="defaultSelectedColumn"
      @closeDialog="showCustomColumnFlag = false"
    /> -->

    <CustomColumnSer
      :props-column-list="columnList"
      :props-column-box-show.sync="showCustomColumnFlag"
      props-column-config-key="trades-custom-column-configs-0421"
      transfer
      @selectColumnData="getSelectColumnData"
    />

    <DownloadNotify :token-no="downloadNotify.token_no" :file-name="downloadNotify.file_name" />
    <!-- 批量下载电子小票弹框 -->
    <el-dialog :visible.sync="downloadRecipeVisible" title="下载电子小票" width="400px">
      <div class="recipe-dialog-content">
        <div>确定批量下载以下电子小票吗？</div>
        <div>
          交易时间：<span>{{ queryForm.beign_time }}</span> 至<span>{{ queryForm.end_time }}</span>
        </div>
        <div>数量：{{ downloadRecipeTotal }}条</div>
      </div>
      <div slot="footer" class="dialog-footer">
        <el-button size="small" @click="downloadRecipeVisible = false">取消</el-button>
        <el-button type="primary" size="small" @click="downElectricRecipe">确定</el-button>
      </div>
    </el-dialog>
  </div>
</template>

<script>
// import { mapGetters } from 'vuex';
import TradeCostInfo from './TradeCostInfo20240307.vue';
import TradeRefundInfo from './TradeRefundInfo.vue';
import CustomColumnSer from '@/components/CustomColumnSer/index.vue';
import DownloadNotify from '@/components/DownloadNotify/index.vue';
// todo
import { cutOutNum, isListNotEmpty, formatDateYYYYMMDDHHMMSS } from '@/utils/comm';
import { accAdd } from '@/api/comm';
import { queryMerByLike, trans_channel_list, trans_channel_list_sum, trans_channel_list_down } from '@/api/trans';
import { downBill, preDownBill } from '@/api/bff/bill';
import formatter from '@/components/CustomColumnSer/trformat.js';
import globalData from '@/global.conf';
export default {
  name: 'HTradeList',
  components: {
    TradeCostInfo,
    TradeRefundInfo,
    CustomColumnSer,
    DownloadNotify,
  },
  // eslint-disable-next-line max-lines-per-function
  data() {
    const defaultDateStart = new Date();
    const defaultStartString =
      defaultDateStart.getFullYear() + '-' + (defaultDateStart.getMonth() + 1) + '-' + defaultDateStart.getDate();
    const defaultDayStart = defaultStartString + ' 00:00:00';

    const defaultDateEnd = new Date();
    const defaultEndString =
      defaultDateEnd.getFullYear() + '-' + (defaultDateEnd.getMonth() + 1) + '-' + defaultDateEnd.getDate();
    const defaultDayEnd =
      defaultEndString +
      ' ' +
      defaultDateEnd.getHours() +
      ':' +
      defaultDateEnd.getMinutes() +
      ':' +
      defaultDateEnd.getSeconds();
    return {
      online_banking_recharge: ['3002', '3003', '3020', '3021'],
      drawerVisible: false,
      drawerTitle: '',
      outFeeConfig: {},
      applyExport: false, // 应用导出
      columnBoxShow: false,
      applyDownList: [], // 同步下载字段名
      queryMerchantsLoading: false,
      merchantOptions: [],
      //第一次选中的时间
      pickerMinDate: '',
      pickerOptions: {
        disabledDate: (time) => {
          // 是否禁用
          let isDisable = false;
          // 需要判断的时间
          const selectDay = this.$moment(time);
          // 今天
          const today = this.$moment().endOf('day');
          // 存在已经选中时间
          if (this.pickerMinDate) {
            // 最小可选时间是30天前
            const minDay = this.$moment(this.pickerMinDate).subtract(30, 'days');
            // 最大可选时间是30天后
            let maxDay = this.$moment(this.pickerMinDate).add(30, 'days');
            // 最大可选时间超过今天，重置最大可选时间为今天
            if (maxDay.isAfter(today)) {
              maxDay = today;
            }
            // 所选时间为在最小时间（30天前）之前或最大时间（30天后且小于今天）之后的设置为true
            isDisable = selectDay.isBefore(minDay) || selectDay.isAfter(maxDay);
          }
          // 不在前后30天区间或超过今天的，返回true
          return isDisable || selectDay.isAfter(today);
        },
        shortcuts: [
          {
            text: '今天',
            onClick: (picker) => {
              const today = this.$moment();
              picker.$emit('pick', [today.clone().startOf('day'), today.clone().endOf('day')]);
            },
          },
          {
            text: '昨天',
            onClick: (picker) => {
              const yesterday = this.$moment().subtract(1, 'days');
              picker.$emit('pick', [yesterday.clone().startOf('day'), yesterday.clone().endOf('day')]);
            },
          },
          {
            text: '最近一周',
            onClick: (picker) => {
              const today = this.$moment();
              const lastweek = this.$moment().subtract(6, 'days');
              picker.$emit('pick', [lastweek.startOf('day'), today.endOf('day')]);
            },
          },
          {
            text: '最近一个月',
            onClick: (picker) => {
              const today = this.$moment();
              const lastmonth = this.$moment().subtract(30, 'days');
              picker.$emit('pick', [lastmonth.startOf('day'), today.endOf('day')]);
            },
          },
        ],
        onPick: ({ maxDate, minDate }) => {
          this.pickerMinDate = minDate.getTime();
          if (maxDate) {
            this.pickerMinDate = '';
          }
        },
      },

      queryForm: {
        min_amt: null, // 交易金额（起）
        max_amt: null, // 交易金额（止）
        beign_time: '', //交易时间（起） yyyy-MM-dd HH:mm:ss
        end_time: '', //交易时间（止） yyyy-MM-dd HH:mm:ss
        product_id: '', //所属产品
        channel_id: '', //服务商商户号
        sub_channel_flag: 'N', //是否包含下级服务商
        mer_id: '', //商户号
        chains_id: '', //总部号
        devs_id: '', //终端号
        acct_div_flag: '', //分账标记
        channel_type: '', //通道类型
        pay_type_list: [], //支付方式
        pay_type: '', //支付方式
        trans_stat: '', //交易状态
        hf_seq_id: '', //全局流水号
        mer_ord_id: '', //商户订单号
        party_order_id: '', //通道流水号
        term_ord_id: '', //终端订单号
        wx_out_order_no: '', //微信支付分商户业务订单号
        subsidy_flag: '', //补贴标记
        fee_flag: '', //手续费收取方式
        fee_rec_type: '', //手续费收取类型
        trans_major_category: '', //交易类型
        page_number: 1,
        page_size: 10,

        time_range_for_page: [defaultDayStart, defaultDayEnd], //交易时间
        unfreeze_time_range_for_page: ['', ''], //解冻时间
        trans_finish_time_for_page: ['', ''], //入账时间,交易完成时间
        sub_channel_flag_for_page: false, //是否包含下级服务商
        sub_mer_flag: 'N', // 是否包含下级商户
        mer_select_val_for_page: '',
        mer_select_type_for_page: 'id',
        order_select_for_page: 'mer_ord_id',
        order_val_for_page: '',
        org_ord_id: '', //原交易订单号
        ext_mer_id: '', //外部商户号
        mer_oper_id: '', //终端操作员
        bank_mode: '', // 业务模式
        device_type: '', //终端类型
        fund_freeze_stat: '',
        start_unfreeze_time: '',
        end_unfreeze_time: '',
        start_trans_finish: '',
        end_trans_finish: '',
      },
      queryFormCache: {}, //按钮点击时，将查询条件缓存到该字段
      queryFormRules: {
        time_range_for_page: [{ required: true, message: '请选择交易时间', trigger: ['change'] }],
        product_id: [{ required: true, message: '请选择所属产品', trigger: ['change'] }],
        min_amt: [
          {
            pattern: '^[0-9]*$',
            message: '只能输入大于0的整数',
            trigger: ['change', 'blur'],
          },
          {
            validator: this.minValidate,
            trigger: ['change', 'blur'],
          },
        ],
        max_amt: [
          {
            pattern: '^[0-9]*$',
            message: '只能输入大于0的整数',
            trigger: ['change', 'blur'],
          },
          {
            validator: this.maxValidate,
            trigger: ['change', 'blur'],
          },
        ],
      },
      showCustomColumnFlag: false,
      customColumnKeyName: 'sercon_trade_list_ck',
      selectedColumn: [],
      allColumn: [],
      checkedData: [
        //禁止选择的列，默认选中不可取消
        'create_time', //创建时间
        'trans_major_category', //交易类型
        'ord_amt', //订单金额(元)
        'trans_stat', //交易状态
        'fee_amt', //手续费(元)
        'mer_huifu_id', //商户号
        'refund_information', // 退款信息
      ],
      columnEnum: {
        create_time: '创建时间',
        trans_major_category: '交易类型',
        pay_type: '支付方式',
        pre_auth_flag: '预授权标记',
        ord_amt: '订单金额(元)',
        fee_amt: '手续费(元)',
        act_ord_amt: '商家实收金额(元)',
        trans_stat: '交易状态',
        trans_finish_time: '交易完成时间',
        party_order_id: '通道流水号',
        mer_huifu_id: '商户号',
        mer_short_name: '商户简称',
        mer_reg_name: '商户名',
        mer_type: '商户类型',
        // actual_pay_channel: '通道类型',
        subsidy_flag: '是否补贴',
        fee_flag: '手续费收取方式',
        fee_rec_type: '手续费收取类型',
        acct_div_flag: '分账标志',
        refund_information: '退款信息',
        dc_type: '卡类型',
        org_ord_id: '原交易订单号',
        devs_id: '终端号',
        out_trans_id: '微信/支付宝/银行订单号',
        req_seq_id: '外部交易流水号',
        ref_num: 'POS交易参考号',
        org_huifu_seq_id: '原全局流水号',
      },
      product_list: [], //产品列表
      acct_div_flag_list: [], //分账标记
      pre_auth_flag_list: [], //预授权标记
      channel_type_list: [], //通道类型
      pay_type_list: [], //支付类型
      trans_stat_list: [], //交易状态
      trans_stat_new_list: [], // 交易状态（新）
      trans_major_category_list: [], //交易类型
      fee_flag_list: [], //手续费收费方式
      fee_rec_type_list: [], //手续费收费类型
      subsidy_flag_list: [], //是否补贴
      dc_type_list: [], //卡类型
      mer_type_list: [], //商户类型
      bank_mode_list: [], // 业务模式
      device_type_list: [], //终端类型
      info_query_condition: {}, //详情查询条件
      info_title: '', //详情标题
      info_flag: '', //refund退款 cost消费
      showTradeInfoFlag: false,

      loadingFlag: false,
      loadingFlagSum: false,
      table_index: 1,
      total_count: 0,
      table_data: [],
      sum_table_data: [], //汇总记录列表
      downloadNotify: {
        token_no: '', //接口返回的文件-token_no
        file_name: '', //接口返回的文件-file_name
      },
      showColumnList: [],
      columnList: [
        {
          prop: 'create_time',
          label: '创建时间',
          isChecked: true,
          disabled: true,
        },
        {
          prop: 'trans_major_category',
          label: '交易类型',
          isChecked: true,
          formatter: 'formatTransMajorCategory',
          disabled: true,
        },
        {
          prop: 'trans_date',
          label: '交易日期',
          isChecked: true,
        },
        {
          prop: 'product_id',
          label: '产品号',
          isChecked: true,
        },

        {
          prop: 'pay_type',
          label: '支付方式',
          isChecked: true,
          formatter: 'formatPayType',
        },
        {
          prop: 'pre_auth_flag',
          label: '预授权标记',
          isChecked: true,
          formatter: 'formatPreAuthFlag',
        },
        {
          prop: 'ord_amt',
          label: '订单金额(元)',
          isChecked: true,
          formatter: 'formatAmt',
          disabled: true,
        },
        {
          prop: 'fee_amt',
          label: '手续费(元)',
          isChecked: true,
          formatter: 'formatAmt',
          disabled: true,
        },
        {
          prop: 'act_ord_amt',
          label: '商家实收金额(元)',
          isChecked: true,
          formatter: 'formatAmt',
        },
        {
          prop: 'trans_stat',
          label: '交易状态',
          isChecked: true,
          formatter: 'formatTransStat',
          disabled: true,
        },
        {
          prop: 'refund_information',
          label: '退款信息',
          isChecked: true,
          formatter: 'formatInformation',
        },
        {
          prop: 'trans_finish_time',
          label: '交易完成时间',
          isChecked: true,
          formatter: 'formatTransFinishTime',
        },
        { prop: 'party_order_id', label: '通道流水号', isChecked: true },
        { prop: 'mer_huifu_id', label: '商户号', isChecked: true },
        { prop: 'mer_short_name', label: '商户简称', isChecked: true },
        {
          prop: 'mer_reg_name',
          label: '商户名',
          isChecked: true,
          disabled: true,
        },
        {
          prop: 'mer_type',
          label: '商户类型',
          isChecked: true,
          formatter: 'formatMerType',
        },
        // {
        //   prop: 'actual_pay_channel',
        //   label: '通道类型',
        //   isChecked: true,
        //   formatter: 'formatActualPayChannel',
        // },
        {
          prop: 'subsidy_flag',
          label: '银行活动手续费补贴',
          isChecked: true,
          formatter: 'formatSubsidyFlag',
        },
        {
          prop: 'fee_flag',
          label: '手续费收取方式',
          isChecked: true,
          formatter: 'formatFeeFlag',
        },
        {
          prop: 'fee_rec_type',
          label: '手续费收取类型',
          isChecked: true,
          formatter: 'formatFeeRecType',
        },
        {
          prop: 'acct_div_flag',
          label: '分账标志',
          isChecked: true,
          formatter: 'formatAcctDivFlag',
        },
        {
          prop: 'console_is_fq',
          label: '是否分期',
          isChecked: true,
          formatter: 'formatIsFq',
        },
        {
          prop: 'console_is_fq_count',
          label: '分期数',
          isChecked: true,
        },
        {
          prop: 'pay_card_id',
          label: '交易卡号',
          isChecked: true,
        },
        {
          prop: 'bank_seq_id',
          label: 'POS交易凭证号',
          isChecked: true,
        },
        {
          prop: 'subsidy_Amt',
          label: '补贴金额',
          isChecked: true,
          formatter: 'formatAmt',
        },
        {
          prop: 'ref_amt',
          label: '可退款金额',
          isChecked: true,
          formatter: 'formatAmt',
        },
        {
          prop: 'org_ord_id',
          label: '原交易订单号',
          isChecked: true,
          formatter: 'formatOrgOrdId',
        },
        {
          prop: 'devs_id',
          label: '终端号',
          isChecked: true,
        },
        {
          prop: 'device_name',
          label: '终端别名',
          isChecked: true,
        },
        {
          prop: 'out_trans_id',
          label: '微信/支付宝/银行订单号',
          isChecked: true,
        },
        {
          prop: 'req_seq_id',
          label: '外部交易流水号',
          isChecked: false,
        },
        {
          prop: 'hf_seq_id',
          label: '全局流水号',
          isChecked: false,
        },
        {
          prop: 'ref_num',
          label: 'POS交易参考号',
          isChecked: false,
        },
        {
          prop: 'fq_type',
          label: '分期类型',
          isChecked: false,
          formatter: 'escapeFqType',
        },
        {
          prop: 'fq_ord_amt',
          label: '分期金额(元)',
          minWidth: 120,
          isChecked: false,
        },
        {
          prop: 'fq_acq_fee_amt',
          label: '分期金额手续费(元)',
          minWidth: 170,
          isChecked: false,
        },
        {
          prop: 'oth_ord_amt',
          label: '分期外金额(元)',
          minWidth: 140,
          isChecked: false,
        },
        {
          prop: 'oth_fee_amt',
          label: '分期外金额手续费(元)',
          minWidth: 180,
          isChecked: false,
        },
        {
          prop: 'out_ord_id',
          label: '终端订单号',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'ord_id',
          label: '订单号',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'mer_ord_id',
          label: '商户订单号',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'remark',
          label: '备注',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'resp_desc',
          label: '结果描述',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'goods_desc',
          label: '商品描述',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'dev_type',
          label: '终端类型',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'fee_huifu_id',
          label: '手续费扣款商户号',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'fee_acct_id',
          label: '手续费扣款账户号',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'card_no',
          label: '结算卡号',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'branch_name',
          label: '开户行',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'console_dc_type',
          label: '卡类型',
          isChecked: true,
          formatter: 'formatDcTypeFlag',
        },
        {
          prop: 'in_acct_id',
          label: '入账方子账户号',
          isChecked: false,
        },
        {
          prop: 'in_huifu_id',
          label: '入账方商户号',
          isChecked: false,
        },
        {
          prop: 'in_huifu_name',
          label: '入账方商户名称',
          isChecked: false,
        },
        {
          prop: 'out_acct_id',
          label: '出账方子账户号',
          isChecked: false,
        },
        {
          prop: 'out_huifu_id',
          label: '出账方商户号',
          isChecked: false,
        },
        {
          prop: 'out_huifu_name',
          label: '出账方商户名称',
          isChecked: false,
        },
        {
          prop: 'org_huifu_seq_id',
          label: '原全局流水号',
          minWidth: 180,
          isChecked: true,
        },
        {
          prop: 'ext_mer_id',
          label: '外部商户号',
          isChecked: false,
        },
        {
          prop: 'acct_finish_time',
          label: '入账时间',
          isChecked: false,
          formatter: 'formatAcctFinishTime',
        },
        {
          prop: 'mer_oper_id',
          label: '终端操作员',
          isChecked: false,
        },
        {
          prop: 'mer_hq_org_huifu_id',
          label: '所属总部商户号',
          isChecked: false,
        },
        {
          prop: 'mer_hq_org_name',
          label: '所属总部商户名称',
          isChecked: false,
        },
        {
          prop: 'device_group_name',
          label: '终端分组名称',
          isChecked: false,
        },
        {
          prop: 'loan_source_flag',
          label: '退款类型',
          isChecked: false,
          formatter: 'formatRefundType',
        },
        {
          prop: 'unionpay_flash_iden',
          label: '云闪付付款',
          isChecked: false,
        },
        {
          prop: 'bank_mode',
          label: '业务模式',
          isChecked: false,
          formatter: 'formatBankModeType',
        },
        {
          prop: 'fund_freeze_stat',
          label: '资金管控标识',
          isChecked: false,
          formatter: 'formatFundFreezeStat',
        },
        {
          prop: 'unfreeze_time',
          label: '资金解冻时间',
          isChecked: false,
        },
        {
          prop: 'unfreeze_amt',
          label: '资金解冻金额(元)',
          isChecked: false,
        },
        {
          prop: 'card_channel_type',
          label: '卡组织',
          isChecked: false,
          formatter: 'formatCardChannelType',
        },
        {
          prop: 'card_sign',
          label: '卡标识',
          isChecked: false,
          formatter: 'formatCardSign',
        },
        {
          prop: 'auth_code_type',
          label: '获取付款码方式',
          isChecked: false,
        },
        {
          prop: 'user_id',
          label: '付款人标识',
          isChecked: false,
        },
        {
          prop: 'is_loan_refund',
          label: '是否垫资退款',
          isChecked: false,
          formatter: 'formatIsLoanRefund',
        },
        {
          prop: 'discount_amt',
          label: '优惠金额(元)',
          isChecked: false,
        },
        {
          prop: 'pay_amt',
          label: '实付金额(元)',
          isChecked: false,
        },
        {
          prop: 'request_source',
          label: '交易来源',
          isChecked: false,
          formatter: 'formatRequestSource',
        },
        {
          prop: 'is_refund_fee',
          label: '是否退还手续费',
          isChecked: false,
          formatter: 'formatIsRefundFee',
        },
      ],
      uiData: [
        {
          prop: 'create_time',
          label: '创建时间',
          isChecked: true,
          disabled: true,
        },
        {
          prop: 'trans_major_category',
          label: '交易类型',
          isChecked: true,
          formatter: 'formatTransMajorCategory',
          disabled: true,
        },
        {
          prop: 'pay_type',
          label: '支付方式',
          isChecked: true,
          formatter: 'formatPayType',
        },
        {
          prop: 'pre_auth_flag',
          label: '预授权标记',
          isChecked: true,
          formatter: 'formatPreAuthFlag',
        },
        {
          prop: 'ord_amt',
          label: '订单金额(元)',
          isChecked: true,
          formatter: 'formatAmt',
          disabled: true,
        },
        {
          prop: 'fee_amt',
          label: '手续费(元)',
          isChecked: true,
          formatter: 'formatAmt',
          disabled: true,
        },
        {
          prop: 'act_ord_amt',
          label: '商家实收金额(元)',
          isChecked: true,
          formatter: 'formatAmt',
        },
        {
          prop: 'trans_stat',
          label: '交易状态',
          isChecked: true,
          formatter: 'formatTransStat',
          disabled: true,
        },
        {
          prop: 'refund_information',
          label: '退款信息',
          isChecked: true,
          formatter: 'formatInformation',
        },
        {
          prop: 'trans_finish_time',
          label: '交易完成时间',
          isChecked: true,
          formatter: 'formatTransFinishTime',
        },
        { prop: 'party_order_id', label: '通道流水号', isChecked: true },
        { prop: 'mer_huifu_id', label: '商户号', isChecked: true },
        { prop: 'mer_short_name', label: '商户简称', isChecked: true },
        {
          prop: 'mer_reg_name',
          label: '商户名',
          isChecked: true,
          disabled: true,
        },
        {
          prop: 'mer_type',
          label: '商户类型',
          isChecked: true,
          formatter: 'formatMerType',
        },
        // {
        //   prop: 'actual_pay_channel',
        //   label: '通道类型',
        //   isChecked: true,
        //   formatter: 'formatActualPayChannel',
        // },
        {
          prop: 'subsidy_flag',
          label: '银行活动手续费补贴',
          isChecked: true,
          formatter: 'formatSubsidyFlag',
        },
        {
          prop: 'fee_flag',
          label: '手续费收取方式',
          isChecked: true,
          formatter: 'formatFeeFlag',
        },
        {
          prop: 'fee_rec_type',
          label: '手续费收取类型',
          isChecked: true,
          formatter: 'formatFeeRecType',
        },
        {
          prop: 'acct_div_flag',
          label: '分账标志',
          isChecked: true,
          formatter: 'formatAcctDivFlag',
        },
        {
          prop: 'console_dc_type',
          label: '卡类型',
          isChecked: true,
          formatter: 'formatDcTypeFlag',
        },
        // {
        //   prop: 'dc_type',
        //   label: '卡类型',
        //   isChecked: true,
        //   formatter: 'formatDcTypeFlag',
        // },

        {
          prop: 'console_is_fq',
          label: '是否分期',
          isChecked: true,
          formatter: 'formatConsoleIsFq',
        },
        {
          prop: 'console_is_fq_count',
          label: '分期数',
          isChecked: true,
        },
        {
          prop: 'pay_card_id',
          label: '交易卡号',
          isChecked: true,
        },
        {
          prop: 'bank_seq_id',
          label: 'POS交易凭证号',
          isChecked: true,
        },
        {
          prop: 'subsidy_Amt',
          label: '补贴金额',
          isChecked: true,
          formatter: 'formatAmt',
        },
        {
          prop: 'ref_amt',
          label: '可退款金额',
          isChecked: true,
          formatter: 'formatAmt',
        },
        {
          prop: 'org_ord_id',
          label: '原交易订单号',
          isChecked: true,
          formatter: 'formatOrgOrdId',
        },
        {
          prop: 'devs_id',
          label: '终端号(终端别名)',
          isChecked: true,
          formatter: 'formatterTerminalId',
        },
        {
          prop: 'out_trans_id',
          label: '微信/支付宝/银行订单号',
          isChecked: true,
        },
        {
          prop: 'req_seq_id',
          label: '外部交易流水号',
          isChecked: false,
        },
        {
          prop: 'ref_num',
          label: 'POS交易参考号',
          isChecked: false,
        },
        {
          prop: 'fq_type',
          label: '分期类型',
          isChecked: false,
          formatter: 'escapeFqType',
        },
        {
          prop: 'fq_ord_amt',
          label: '分期金额(元)',
          minWidth: 120,
          isChecked: false,
        },
        {
          prop: 'fq_acq_fee_amt',
          label: '分期金额手续费(元)',
          minWidth: 170,
          isChecked: false,
        },
        {
          prop: 'oth_ord_amt',
          label: '分期外金额(元)',
          minWidth: 140,
          isChecked: false,
        },
        {
          prop: 'oth_fee_amt',
          label: '分期外金额手续费(元)',
          minWidth: 180,
          isChecked: false,
        },
        {
          prop: 'org_huifu_seq_id',
          label: '原全局流水号',
          minWidth: 180,
          isChecked: true,
        },
      ],
      statusData: [{ text: '详情', type: 'text', handleClick: this.tradeInfo }],
      // listData: [],
      listQuery: {
        total: 0,
        page: 1,
        limit: 10,
      },
      isSearchMore: false,
      isSumMore: false,
      showTableColsAlert: false,
      scrollTarget: null,
      scrollCallback: null,
      showRecipeDialog: false, // 是否显示电子签购单弹框
      detailRowInfo: null, // 查看详情的行数据
      showRecipeBtn: false, // 是否显示电子签购单按钮
      // 订单号选项
      selectInputOption: [
        { label: '终端订单号', value: 'term_ord_id' },
        { label: '商户订单号', value: 'mer_ord_id' },
        { label: '微信/支付宝/银行订单号', value: 'out_trans_id' },
        { label: '全局流水号', value: 'hf_seq_id' },
        { label: '通道流水号', value: 'party_order_id' },
        { label: '原交易订单号', value: 'org_ord_id' },
        { label: '外部交易流水号', value: 'req_seq_id' },
        { label: '商户业务订单号', value: 'wx_out_order_no' },
      ],
      // 批量下载电子小票弹框是否显示
      downloadRecipeVisible: false,
      // 批量下载电子小票下载数量
      downloadRecipeTotal: 0,
    };
  },
  watch: {
    'queryForm.time_range_for_page': {
      deep: true,
      immediate: true,
      /**
       * 监听交易日期
       * @param {String} newVal 新的交易日期
       */
      handler(newVal) {
        this.queryForm.beign_time = '';
        this.queryForm.end_time = '';
        if (newVal[0]) {
          this.queryForm.beign_time = formatDateYYYYMMDDHHMMSS(newVal[0]);
        }
        if (newVal[1]) {
          this.queryForm.end_time = formatDateYYYYMMDDHHMMSS(newVal[1]);
        }
      },
    },
    'queryForm.sub_channel_flag_for_page': {
      deep: true,
      immediate: true,
      /**
       * 包含下级服务商
       * @param {String} newVal 包含下级服务商
       */
      handler(newVal) {
        this.queryForm.sub_channel_flag = newVal ? 'Y' : 'N';
      },
    },
    'queryForm.unfreeze_time_range_for_page': {
      deep: true,
      immediate: true,
      /**
       * 监听交易日期
       * @param {String} 新的交易日期
       */
      handler(newVal) {
        this.queryForm.start_unfreeze_time = '';
        this.queryForm.end_unfreeze_time = '';
        // 存在开始日期
        if (newVal[0]) {
          this.queryForm.start_unfreeze_time = formatDateYYYYMMDDHHMMSS(newVal[0]);
        }
        // 存在结束日期
        if (newVal[1]) {
          this.queryForm.end_unfreeze_time = formatDateYYYYMMDDHHMMSS(newVal[1]);
        }
      },
    },
    'queryForm.trans_finish_time_for_page': {
      deep: true,
      immediate: true,
      /**
       * 监听交易日期
       * @param {String} 新的交易日期
       */
      handler(newVal) {
        this.queryForm.start_trans_finish = '';
        this.queryForm.end_trans_finish = '';
        // 存在开始日期
        if (newVal[0]) {
          this.queryForm.start_trans_finish = formatDateYYYYMMDDHHMMSS(newVal[0]);
        }
        // 存在结束日期
        if (newVal[1]) {
          this.queryForm.end_trans_finish = formatDateYYYYMMDDHHMMSS(newVal[1]);
        }
      },
    },
    'queryForm.mer_select_val_for_page': {
      deep: true,
      immediate: true,
      // eslint-disable-next-line @fone/func-annotation
      handler(newVal) {
        const mer_select_type = this.queryForm.mer_select_type_for_page;
        if (mer_select_type === 'id') {
          this.queryForm.mer_id = newVal;
        }
      },
    },

    'queryForm.order_select_for_page': {
      deep: true,
      immediate: true,
      // eslint-disable-next-line @fone/func-annotation
      handler(newVal) {
        this.selectInputOption.forEach((item) => {
          if (item.value === newVal) {
            this.queryForm[item.value] = this.queryForm.order_val_for_page;
          } else {
            this.queryForm[item.value] = '';
          }
        });
      },
    },
    'queryForm.order_val_for_page': {
      deep: true,
      immediate: true,
      // eslint-disable-next-line @fone/func-annotation
      handler(newVal) {
        const order_type = this.queryForm.order_select_for_page;
        this.selectInputOption.forEach((item) => {
          if (item.value === order_type) {
            this.queryForm[item.value] = newVal;
          } else {
            this.queryForm[item.valueVal] = '';
          }
        });
      },
    },
  },
  async created() {
    if (!this.channel_huifu_id) {
      await this.$hfStore.dispatch('user/getUserInfo');
    }
    this.initEnumList();
  },
  async mounted() {
    if (!this.channel_huifu_id) {
      await this.$hfStore.dispatch('user/getUserInfo');
    }
    // 记录用户点击页面入口到页面完成渲染的时间
    function setPosition(popper, reference) {
      popper.style.left = `${reference.getBoundingClientRect().left}px`;
    }
    // 监听时间组件的下拉框显隐（因为首次进入未曾渲染，所以得在其渲染出来才可以操作）
    this.$watch(
      () => {
        // console.log(this.$refs.datePoint);
        return this.$refs.datePoint.pickerVisible;
      },
      (val) => {
        // 下拉框的dom
        const popper = this.$refs.datePoint.picker.$el;
        // 点击区域的dom，用于参考设置位置
        const reference = this.$refs.datePoint.$el;
        function scrollCallback() {
          setPosition(popper, reference);
        }
        // eslint-disable-next-line no-unused-expressions
        !this.scrollCallback && (this.scrollCallback = scrollCallback.bind(this));
        if (val) {
          // 滚动目标区域
          this.scrollTarget = this.$refs.datePoint.popperJS.state.scrollTarget;
          // 调用其自身方法去除事件监听（该方法在IIFE之内，在外部无法通过removeEventListener去除监听）
          this.$refs.datePoint.popperJS._removeEventListeners();
          //  下拉框渲染完毕重设位置，加setTimeout是为简单处理dom渲染，不然一些诸如getBoundingClientRect方法取得值不是渲染之后的
          this.$refs.datePoint.picker.$nextTick(function () {
            setTimeout(function () {
              setPosition(popper, reference);
            }, 200);
          });
          //  通过之前保存的滚动目标区域添加scroll的监听，使得滚动时可以重设位置
          this.scrollTarget.addEventListener('scroll', this.scrollCallback);
        } else {
          //  当然，下拉框去除也得去除监听
          this.scrollTarget.removeEventListener('scroll', this.scrollCallback);
        }
      },
    );
    this.handleUrlParams();
  },
  methods: {
    /**
     * @Description: 分账详情事件
     * @return {*}
     */
    costDivideAccountDetailHandle(data) {
      this.$emit('costDivideAccountDetail', data);
    },
    /**
     * @Description: 分账详情事件
     * @return {*}
     */
    refundDivideAccountDetailHandle(data) {
      this.$emit('refundDivideAccountDetail', data);
    },
    // 处理从微信支付分跳转过来的时候参数的处理
    handleUrlParams() {
      const { orderType, orderNum, dg_create_time } = this.$route.query;
      // 存在orderType,orderNum
      if (orderType && orderNum) {
        this.queryForm.order_select_for_page = orderType;
        this.queryForm.order_val_for_page = orderNum;
        if (orderType === 'hf_seq_id') {
          this.queryForm.hf_seq_id = orderNum;
          if (dg_create_time) {
            this.queryForm.time_range_for_page = [dg_create_time + ' 00:00:00', dg_create_time + ' 23:59:59'];
            this.queryForm.beign_time = dg_create_time + ' 00:00:00';
            this.queryForm.end_time = dg_create_time + ' 23:59:59';
          }
          this.queryList(1, 10, 'btn');
        }
      }
    },
    /**
     * 获取表格项数据
     */
    getSelectColumnData(columnData) {
      const { columnList, outColumnList, applyExport } = columnData;
      this.applyExport = applyExport;
      // 判断是否有数据
      if (columnList && columnList.length) {
        this.showColumnList = [];
        const tmpExportPropsList = [];
        columnList.forEach((v) => {
          const { prop, label } = v;
          const itemData = {
            key: prop,
            name: label,
          };
          tmpExportPropsList.push(itemData);
        });
        setTimeout(() => {
          this.showColumnList = columnList;
          // 是否同步已经选择导出
          if (!applyExport) {
            this.applyDownList = tmpExportPropsList;
          } else {
            const outTmpExportPropsList = [];
            outColumnList.forEach((outV) => {
              const { prop, label } = outV;
              const itemData = {
                key: prop,
                name: label,
              };
              outTmpExportPropsList.push(itemData);
            });
            this.applyDownList = [...tmpExportPropsList, ...outTmpExportPropsList];
          }
        }, 200);
      }
    },
    /**
     *  表头配置请求table数据
     * @param {object} object.page 页数 object.limit 每页条数
     */
    onQuery({ page, limit }) {
      //分页查询
      this.listQuery.page = page;
      this.listQuery.limit = limit;
      this.queryList(this.listQuery.page, this.listQuery.limit, 'btn');
    },
    // eslint-disable-next-line @fone/func-annotation
    closeAlert() {
      this.showTableColsAlert = false;
    },
    //初始化枚举值
    initEnumList() {
      this.product_list = this.products;
      this.queryForm.channel_id = this.channel_huifu_id;

      if (this.product_list.length === 1) {
        this.queryForm.product_id = this.product_list[0].product_id;
      }

      //通道类型
      this.channel_type_list = [
        { key: '', label: '全部' },
        { key: '01', label: '' },
        { key: '02', label: '数字货币' },
        { key: '03', label: '合利宝' },
        { key: '04', label: '随行付' },
        { key: '05', label: '海科' },
      ];

      //分账标记
      this.acct_div_flag_list = [
        { key: '0', label: '不分账' },
        { key: '1', label: '实时分账' },
        { key: '2', label: '延迟分账 ' },
      ];

      //预授权标记
      this.pre_auth_flag_list = [
        { key: '0', label: '非预授权' },
        { key: '1', label: '预授权' },
        { key: '2', label: '预授权完成 ' },
      ];

      //支付方式
      this.pay_type_list = [
        { key: '', label: '全部（不包含余额支付入金）' },
        { key: '01', label: '刷卡' },
        { key: '02', label: '银联二维码' },
        { key: '03', label: '银联统一支付' },
        { key: '04', label: '微信' },
        { key: '05', label: '支付宝' },
        { key: '06', label: '数字货币' },
        { key: '07', label: '网银' },
        { key: '08', label: '快捷' },
        { key: '09', label: '代发' },
        { key: '10', label: '代扣' },
        { key: '11', label: '手机WAP支付' },
        // { key: '12', label: '转账' },
        { key: '12', label: '余额支付（出金）' },
        { key: '21', label: '全域资金管理' },
        { key: '22', label: '银行大额支付' },
        { key: '13', label: '其它' },
        { key: 'A2', label: '余额支付（入金）' },
        { key: '23', label: '分期支付' },
      ];

      //交易状态
      this.trans_stat_list = [
        { key: 'P', label: '处理中' },
        { key: 'S', label: '成功' },
        { key: 'F', label: '失败' },
      ];

      // 交易状态（新）
      this.trans_stat_new_list = [
        { key: 'P', label: '处理中' },
        { key: 'S', label: '成功' },
        { key: 'F', label: '失败' },
        { key: 'C', label: '部分成功' },
      ];

      //交易类型
      this.trans_major_category_list = [
        { key: '1', label: '消费' },
        { key: '2', label: '退款' },
      ];

      //冻结状态
      this.unfreeze_list = [
        { key: 'ALL', label: '全部（冻结+解冻）' },
        { key: 'FREEZE', label: '冻结' },
        { key: 'UNFREEZE', label: '解冻' },
      ];

      //手续费收费方式
      this.fee_flag_list = [
        { key: '1', label: '外扣' },
        { key: '2', label: '内扣' },
      ];

      //手续费收费类型
      this.fee_rec_type_list = [
        { key: '1', label: '实收' },
        { key: '2', label: '后收' },
      ];

      //是否补贴
      this.subsidy_flag_list = [
        { key: '0', label: '不补贴' },
        { key: '1', label: '部分补贴' },
        { key: '2', label: '补贴' },
      ];

      //卡类型
      this.dc_type_list = [
        { key: 'D', label: '借记卡' },
        { key: 'C', label: '贷记卡' },
        { key: 'S', label: '准贷记卡' },
        { key: 'P', label: '预付费卡' },
        { key: 'O', label: '其他卡' },
        { key: '1', label: '借记卡' },
        { key: '2', label: '贷记卡' },
        { key: '', label: '其他' },
        { key: '3', label: '其他' },
      ];

      //商户类型
      this.mer_type_list = [
        { key: '1', label: '企业' },
        { key: '2', label: '小微' },
      ];
      //是否分期
      this.console_is_fq_list = [
        { key: '0', label: '不分期' },
        { key: '1', label: '分期' },
      ];
      this.bank_mode_list = globalData.bank_mode_list;
      this.device_type_list = globalData.DEVICE_LIST;
    },
    // eslint-disable-next-line @fone/func-annotation, consistent-return
    minValidate(rule, value, callback) {
      if (value && this.queryForm.max_amt) {
        if (Number(value) > Number(this.queryForm.max_amt)) {
          return callback(new Error('交易金额开始值要比结束值小'));
        }
        callback();
      }
      callback();
    },
    // eslint-disable-next-line @fone/func-annotation, consistent-return
    maxValidate(rule, value, callback) {
      if (value) {
        if (Number(value) < Number(this.queryForm.min_amt)) {
          return callback(new Error('交易金额结束值要比开始值大'));
        }
        callback();
      }
      callback();
    },
    //显示自定义列 组件
    showCustomColumn() {
      this.allColumn = [];
      for (const key in this.columnEnum) {
        this.allColumn.push({
          key: key,
          name: this.columnEnum[key],
        });
      }
      this.showCustomColumnFlag = true;
    },
    // eslint-disable-next-line @fone/func-annotation
    showOrHide(key) {
      if (this.selectedColumn.length === 0 || this.selectedColumn.indexOf(key) !== -1) {
        return true;
      }
      return false;
    },
    //导出
    exportExcel() {
      const loading = this.$loading({
        lock: true,
        text: '处理中',
        spinner: 'el-icon-loading',
        background: 'rgba(0, 0, 0, 0.7)',
      });
      // 判断是否同步报表导出字段
      // const newArr = this.applyDownList.filter(item => !['card_channel_type', 'card_sign'].includes(item.key));
      // if(this.queryForm.pay_type_list !== '01'){
      //   this.queryFormCache.custom_column_list = newArr;
      // }else{
      //   this.queryFormCache.custom_column_list = this.applyDownList;
      // }
      this.queryFormCache.custom_column_list = this.applyDownList;
      trans_channel_list_down({
        ...this.queryFormCache,
      })
        .then((res) => {
          loading.close();
          if (!res.token_no) {
            this.$message({
              type: 'error',
              message: '文件导出失败，接口返回为空',
            });
            return;
          }
          this.downloadNotify.token_no = res.token_no;
        })
        .catch(() => {
          loading.close();
        });
    },
    /**
     * 交易详情
     * @param {object} row 表格行数据
     */
    tradeInfo(row) {
      if (!row.mer_huifu_id) {
        this.$message({
          type: 'warning',
          message: '参数错误：商户号为空',
        });
        return;
      }
      if (!row.hf_seq_id) {
        this.$message({
          type: 'warning',
          message: '参数错误：全局流水号为空',
        });
        return;
      }
      if (!row.product_id) {
        this.$message({
          type: 'warning',
          message: '参数错误：产品号为空',
        });
        return;
      }
      if (!row.trans_date) {
        this.$message({
          type: 'warning',
          message: '参数错误：交易日期为空',
        });
        return;
      }
      // 微信支付宝预授权查询添加real_trans_type字段
      let real_trans_type = '';
      // trans_major_category	交易大类 1-正向交易流水 2-退款交易流水
      if (row.trans_major_category === '1') {
        this.info_title = '消费详情';
        if (this.online_banking_recharge.includes(row.real_trans_type)) {
          this.info_title = '充值详情';
        }
        this.info_flag = 'cost';
        // 微信-消费-预授权完成real_trans_type传4007
        if (row.pay_type === '04' && row.pre_auth_flag === '2') {
          real_trans_type = '4007';
        }
        // 支付宝-消费-预授权real_trans_type传4004
        if (row.pay_type === '05' && row.pre_auth_flag === '1') {
          real_trans_type = '4004';
        }
        // 转账real_trans_type传ACCT_PAYMENT
        if (row.pay_type === '12') {
          real_trans_type = 'ACCT_PAYMENT';
        }
      } else if (row.trans_major_category === '2') {
        this.info_flag = 'refund';
        this.info_title = '退款详情';
        // 微信-退款-预授权完成real_trans_type传4003
        if (row.pay_type === '04' && row.pre_auth_flag === '2') {
          real_trans_type = '4003';
        }
        // 支付宝-退款-预授权real_trans_type传4000
        if (row.pay_type === '05' && row.pre_auth_flag === '1') {
          real_trans_type = '4000';
        }

        // 转账real_trans_type传ACCT_PAYMENT
        if (row.pay_type === '12') {
          real_trans_type = 'ACCT_PAYMENT';
        }
      } else {
        this.$message({
          type: 'warning',
          message: '参数错误：交易类型为空',
        });
        return;
      }
      this.info_query_condition = {
        huifu_id: row.mer_huifu_id, //商户号
        hf_seq_id: row.hf_seq_id, //全局流水号
        product_id: row.product_id, //产品号
        trans_date: row.trans_date, //交易日期,yyyyMMdd
        create_time: row.create_time, //交易日期,yyyyMMdd HH:ii:ss
        actual_pay_channel: row.actual_pay_channel, //通道类型
        mer_ord_id: row.mer_ord_id, //商户订单号 预授权查询需要
        ord_id: row.ord_id, //商户订单号 预授权查询需要
        pre_auth_flag: row.pre_auth_flag, //预授权标记 预授权查询需要
        trans_major_category: row.trans_major_category, //交易类型  预授权查询需要
        pay_type: row.pay_type, //支付方式 pay_type
        real_trans_type, //预授权
        is_signature: 'Y', // 是否签名 Y-签名，N-不签名,默认不签名
        deviceName: row.device_name, // 终端别名
        org_ord_id: row.ord_id, //商户订单号 退款列表查询需要
        fee_flag: row.fee_flag,
        fee_rec_type: row.fee_rec_type,
        bank_mode: row.bank_mode,
        table_name: row.table_name,
        trans_type: row.real_trans_type,
      };
      this.showTradeInfoFlag = true;
      this.detailRowInfo = row;
    },

    /**
     * 交易详情针从退款跳转
     * @param {Object} row 行数据
     * @param type 是否只是获取详情参数不打开详情弹窗1-是
     */
    tradeInfotoTrans(row) {
      if (!row.mer_huifu_id) {
        this.$message({
          type: 'warning',
          message: '参数错误：商户号为空',
        });
        return;
      }
      if (!row.org_huifu_seq_id) {
        this.$message({
          type: 'warning',
          message: '参数错误：原全局流水号为空',
        });
        return;
      }
      if (!row.product_id) {
        this.$message({
          type: 'warning',
          message: '参数错误：产品号为空',
        });
        return;
      }
      if (!row.trans_date) {
        this.$message({
          type: 'warning',
          message: '参数错误：交易日期为空',
        });
        return;
      }
      // if (!row.org_create_time) {
      //   this.$message({
      //     type: 'warning',
      //     message: '参数错误：原创建时间为空',
      //   });
      //   return;
      // }
      this.info_title = '消费详情';
      if (this.online_banking_recharge.includes(row.real_trans_type)) {
        this.info_title = '充值详情';
      }
      this.info_flag = 'cost';
      this.info_query_condition = {
        huifu_id: row.mer_huifu_id, //商户号
        hf_seq_id: row.org_huifu_seq_id, //全局流水号
        product_id: row.product_id, //产品号
        trans_date: row.trans_date, //交易日期,yyyyMMdd
        create_time: row.org_create_time, //交易日期,yyyyMMdd HH:ii:ss
        actual_pay_channel: row.actual_pay_channel, //通道类型
        ord_id: row.org_ord_id, //原商户订单号
        org_ord_id: row.org_ord_id, // 退款列表查询的原交易订单号
        fee_flag: row.fee_flag,
        fee_rec_type: row.fee_rec_type,
        pay_type: row.pay_type, //支付方式 pay_type
        pre_auth_flag: row.pre_auth_flag, //预授权标记 预授权查询需要
        bank_mode: row.bank_mode,
        table_name: row.table_name,
        trans_type: row.real_trans_type,
        org_trans_type: row.org_trans_type,
      };
      this.showTradeInfoFlag = true;
      this.detailRowInfo = row;
    },

    //重置查询条件
    resetQueryForm() {
      Object.assign(this.$data.queryForm, this.$options.data().queryForm);
      this.queryForm.channel_id = this.channel_huifu_id;
      this.$nextTick(() => {
        if (this.$refs.queryFormRef) {
          this.$refs.queryFormRef.clearValidate();
        }
      });
    },
    // eslint-disable-next-line @fone/func-annotation
    queryList(page_num, page_size, from) {
      // 记录用户发起查询的时间
      if (page_num !== undefined && !isNaN(page_num)) {
        this.queryForm.page_number = page_num;
        this.listQuery.page = page_num;
      }
      if (page_size !== undefined && !isNaN(page_size)) {
        this.queryForm.page_size = page_size;
        this.listQuery.limit = page_size;
      }

      this.$refs.queryFormRef.validate((res) => {
        if (!res) {
          return;
        }
        if (!this.queryForm.channel_id && !this.queryForm.mer_id && !this.queryForm.chains_id) {
          this.$message({
            type: 'warning',
            message: '服务商商户号、商户号、总部号 不能同时为空',
          });
          return;
        }

        //点击查询按钮时，将查询条件缓存到cache中
        if (from === 'btn') {
          this.queryFormCache = {
            ...this.queryForm,
            min_amt: Number(this.queryForm.min_amt) || '',
            max_amt: Number(this.queryForm.max_amt) || '',
          };
        } else {
          this.queryFormCache.page_number = this.queryForm.page_number;
          this.queryFormCache.page_size = this.queryForm.page_size;
        }

        this.loadingFlag = true;

        trans_channel_list({
          ...this.queryFormCache,
        })
          .then((res) => {
            this.loadingFlag = false;
            this.listQuery.total = Number(res.total);
            this.table_data = isListNotEmpty(res.result_list) ? res.result_list : [];
            this.total_count = Number(res.total);
          })
          .catch(() => {
            this.loadingFlag = false;
          });

        //通过查询按钮点击时，查询汇总信息
        if (from === 'btn') {
          //查询交易汇总接口
          this.loadingFlagSum = true;
          trans_channel_list_sum({
            ...this.queryFormCache,
          })
            .then((res) => {
              this.loadingFlagSum = false;
              this.sum_table_data = isListNotEmpty(res.result_list) ? res.result_list : [];
            })
            .catch(() => {
              this.loadingFlagSum = false;
            });
        }
      });
    },
    /**
     * 分页页码变化
     * @param {Number} val
     */
    handleNumChange(val) {
      this.queryForm.page_number = val;
      this.queryList();
    },

    // eslint-disable-next-line @fone/func-annotation
    merTypeSelectChange() {
      this.merchantOptions = [];
      this.queryForm.mer_select_val_for_page = '';
      this.queryForm.mer_id = '';
    },
    // eslint-disable-next-line @fone/func-annotation
    merSelect(val) {
      this.queryForm.mer_id = val.huifu_id;
    },
    // eslint-disable-next-line @fone/func-annotation
    querySearch(queryString) {
      this.queryForm.mer_id = '';
      if (
        !this.queryForm.product_id &&
        (this.queryForm.mer_select_type_for_page === 'name' || this.queryForm.mer_select_type_for_page === 'fullName')
      ) {
        this.$message({
          message: '请先选择产品',
          type: 'warning',
        });
        this.merchantOptions = [];
        return;
      }
      if (!queryString) {
        this.merchantOptions = [];
        return;
      }
      if (this.queryForm.mer_select_type_for_page === 'name') {
        this.queryMerchantsLoading = true;
        queryMerByLike({
          product_id: this.queryForm.product_id,
          name: queryString,
          name_type: '02', //01:商户注册名称；02：商户简称；03：总部名称；
          page_limtit: '100',
        })
          .then((res) => {
            this.queryMerchantsLoading = false;
            if (isListNotEmpty(res.result)) {
              this.merchantOptions = res.result.map((item) => ({
                value: item.huifu_id,
                label: (item.short_name || item.mer_name) + ' | ' + item.huifu_id,
              }));
            } else {
              this.merchantOptions = [];
            }
          })
          .catch(() => {
            this.merchantOptions = [];
            this.queryMerchantsLoading = false;
          });
      } else if (this.queryForm.mer_select_type_for_page === 'fullName') {
        this.queryMerchantsLoading = true;
        queryMerByLike({
          product_id: this.queryForm.product_id,
          name: queryString,
          name_type: '01', //01:商户注册名称；02：商户简称；03：总部名称；
          page_limtit: '100',
        })
          .then((res) => {
            this.queryMerchantsLoading = false;
            if (isListNotEmpty(res.result)) {
              this.merchantOptions = res.result.map((item) => ({
                value: item.huifu_id,
                label: (item.mer_name || item.short_name) + ' | ' + item.huifu_id,
              }));
            } else {
              this.merchantOptions = [];
            }
          })
          .catch(() => {
            this.merchantOptions = [];
            this.queryMerchantsLoading = false;
          });
      }
    },
    /**
     * 原交易订单号
     * @param {object} row 表格行数据
     */
    formatOrgOrdId(row) {
      // 仅退款交易时，原交易订单号有值，取商户的原商户订单号
      return row.trans_major_category && row.trans_major_category === '2' ? row.org_ord_id : '';
    },
    /**
     * 终端号（终端别名）
     * @param {Object} row 行数据
     */
    formatterTerminalId(row) {
      const { devs_id: devsId, device_name: devicName } = row;
      // 存在终端别名
      if (devicName) {
        return `${devsId}(${devicName})`;
      }
      return devsId;
    },

    /**
     * 交易状态转换
     * @param {object} row 表格行数据
     */
    formatTransStat(row) {
      const code = row.trans_stat || '';
      let desc = '';
      this.trans_stat_list.forEach((item) => {
        // 查找code
        if (item.key === code) {
          desc = item.label;
        }
      });

      // 未返回值
      if (desc === '') {
        desc = code;
      }
      return desc;
    },

    formatTransStatNew(row) {
      const code = row.trans_stat || '';
      let desc = '';
      this.trans_stat_new_list.forEach((item) => {
        // eslint-disable-next-line @fone/if-annotation
        if (item.key === code) {
          desc = item.label;
        }
      });
      // desc不存在
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 格式化 交易完成时间
     * @param {object} row 表格行数据
     */
    formatTransFinishTime(row) {
      if (row.trans_finish_time === '2000-01-01 00:00:00') {
        return '';
      }
      return row.trans_finish_time;
    },
    /**
     * 商户类型formatter
     * @param {Object} row 行数据
     */
    formatMerType(row) {
      const code = row.mer_type || '';
      let desc = '';
      this.mer_type_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 是否补贴列表format
     * @param {object} row 行对像
     * @return {string} desc 是否补贴映射字符串
     */
    formatSubsidyFlag(row) {
      const code = row.subsidy_flag || '';
      let desc = '';
      this.subsidy_flag_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 手续费收取方式formatter
     * @param {Object} row 行数据
     */
    formatFeeFlag(row) {
      const code = row.fee_flag || '';
      let desc = '';
      this.fee_flag_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 手续费收取类型formatter
     * @param {Object} row 行数据
     */
    formatFeeRecType(row) {
      const code = row.fee_rec_type || '';
      let desc = '';
      this.fee_rec_type_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 分账标记formatter
     * @param {Object} row 行数据
     */
    formatAcctDivFlag(row) {
      const code = row.acct_div_flag || '';
      let desc = '';
      this.acct_div_flag_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 交易类型列表format
     * @param {object} row 行对像
     * @return {string} desc 交易类型映射字符串
     */
    formatTransMajorCategory(row) {
      const code = row.trans_major_category || '';
      let desc = '';
      this.trans_major_category_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 支付类型列表format
     * @param {object} row 行对像
     * @return {string} desc 支付类型映射字符串
     */
    formatPayType(row) {
      const code = row.pay_type || '';
      let desc = '';
      this.pay_type_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 预授权标记formatter
     * @param {Object} row 行数据
     */
    formatPreAuthFlag(row) {
      const code = row.pre_auth_flag || '';
      let desc = '';
      this.pre_auth_flag_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 退款信息format通过可退金额与交易金额比对，
     * 相等则无退款发生，可退金额为0，则是全额退款，可退金额小于交易金额则是部分退款
     * @param {object} row 表格行数据
     */
    // eslint-disable-next-line consistent-return
    formatInformation(row) {
      if (row.trans_major_category === '2') {
        if (row.org_ord_amt === row.ord_amt) {
          return '全额退款';
        } else {
          return '有部分退款';
        }
      } else {
        if (row.ord_amt === row.ref_amt) {
          return '';
        } else if (Number(row.ref_amt) === 0) {
          return '全额退款';
        } else if (Number(row.ref_amt) < Number(row.ord_amt)) {
          return '有部分退款';
        }
      }
    },
    /**
     * 通道类型
     * @param {object} row 表格行数据
     */
    formatActualPayChannel(row) {
      let code = row.actual_pay_channel || '';

      //05-钱宝，转为
      code = code === 'NA' || code === '05' ? '01' : code;

      let desc = '';
      this.channel_type_list.forEach((item) => {
        if (item.key === code) {
          desc = item.label;
        }
      });
      if (desc === '') {
        desc = code;
      }
      return desc;
    },
    /**
     * 金额formatAmtFeeAmt
     * @param {Object} row 行数据
     */
    formatAmtFeeAmt(row, cellValue) {
      if (!row.fee_huifu_id && row.pay_type === '12') {
        return '见详情';
      } else {
        return cellValue;
      }
    },
    /**
     * 金额formatter
     * @param {Object} row 行数据
     */
    formatAmt(row, column, cellValue) {
      let num = cutOutNum(cellValue);
      //trans_major_category 2-退款交易流水
      if (!isNaN(num) && row.trans_major_category && row.trans_major_category === '2' && Number(num) > 0) {
        num = '-' + num;
      }
      return num;
    },
    handleChange(value) {
      //不是全部、全域资金管理、银行大额支付  业务模式不展示绑定值设为全部
      if (
        !(
          this.queryForm.pay_type_list.length === 0 ||
          this.queryForm.pay_type_list?.some((item) => item === '') ||
          this.queryForm.pay_type_list?.some((item) => item === '21') ||
          this.queryForm.pay_type_list?.some((item) => item === '22')
        )
      ) {
        this.queryForm.bank_mode = '';
      }
      if (value.length > 0) {
        if (value[value.length - 1] === '') {
          this.queryForm.pay_type_list = [];
          // this.queryForm.pay_type_list  = ['']
          //   .concat(
          //     this.pay_type_list
          //       .map(item => item.key)  // 获取所有 key 值
          //       .filter(key => key !== 'A2') // 去除 'A2'
          //   );
        } else if (value[value.length - 1] === 'A2') {
          this.queryForm.pay_type_list = ['A2'];
        } else {
          const filteredArr = value.filter((item) => item !== '' && item !== 'A2');
          this.queryForm.pay_type_list = filteredArr;
        }
      }
    },

    /**
     * 是否跳转原交易
     */
    isJumpRef(row) {
      let preAuthFlag = row.pre_auth_flag || '';
      let payType = row.pay_type || '';
      if (preAuthFlag === '0') {
        if (payType === '05' || payType === '04' || payType === '02' || payType === '23') {
          return true;
        } else if (payType === '22') {
          return true;
        }
        return false;
      } else if ((preAuthFlag === '1' || preAuthFlag === '2') && payType !== '01') {
        return true;
      }
      return false;
    },

    // eslint-disable-next-line @fone/func-annotation
    toggleSearchMore() {
      this.isSearchMore = !this.isSearchMore;
    },
    // eslint-disable-next-line @fone/func-annotation
    toggleSumMore() {
      this.isSumMore = !this.isSumMore;
    },
    /**
     * 从组件内部传出交易详情
     * @param {detail} 交易详情
     */
    getRowDetailInfo(detail = {}) {
      const { trans_stat, pay_type, devs_id } = detail;
      // 100-银行卡，101-支付宝，102-微信，103-银联扫码，104-支付宝，105-微信，106-数字货币
      const showBtnType = ['100', '101', '102', '103', '104', '105', '106'];
      // 以上支付方式,存在devs_id且trans_stat为S成功状态，才展示电子购票单入口
      this.showRecipeBtn = showBtnType.includes(pay_type) && Boolean(devs_id) && trans_stat === 'S';
    },

    // 点击下载电子小票按钮，获取小票数量
    async getElectricRecipeNum() {
      const { beign_time, end_time, hf_seq_id, min_amt, max_amt, ...reset } = this.queryForm;
      // 交易日期结束日期一个月前的日期
      const beforeMonthDay = this.$moment(end_time).subtract(1, 'months');
      // 判断所选交易日期是否超过一个月
      if (beforeMonthDay.isAfter(this.$moment(beign_time), 'day')) {
        this.$message({
          type: 'error',
          message: '不支持下载超过1个月的交易电子小票',
        });
      } else {
        const reqParams = {
          begin_time: beign_time,
          hf_seq_id2: hf_seq_id,
          end_time,
          min_amt: min_amt || 0,
          max_amt: max_amt || 9900000000,
          ...reset,
        };
        delete reqParams.page_number;
        delete reqParams.page_size;
        // 请求下载电子小票统计接口
        const { data } = await preDownBill(reqParams);
        // 可下载的小票数为0
        if (data.total_cnt === 0) {
          this.$message({
            type: 'error',
            message: '没有可下载的交易电子小票/您的账号暂未开通此功能',
          });
        } else if (data.total_cnt > 100) {
          // 可下载的小票数超过100条
          this.$message({
            type: 'error',
            message: '电子小票已超过100条最大下载数量限制，请重新选择交易时间',
          });
        } else {
          this.downloadRecipeVisible = true;
          this.downloadRecipeTotal = data.total_cnt;
        }
      }
    },

    // 下载电子小票
    async downElectricRecipe() {
      const { beign_time, hf_seq_id, min_amt, max_amt, ...reset } = this.queryForm;
      const reqParams = {
        begin_time: beign_time,
        hf_seq_id2: hf_seq_id,
        min_amt: min_amt || '',
        max_amt: max_amt || '',
        ...reset,
      };
      delete reqParams.page_number;
      delete reqParams.page_size;

      const { data } = await downBill(reqParams);
      this.$notify({
        title: '提示',
        message: `文件生成中，前往下载中心下载，令牌:${data.token_no || ''}`,
        duration: 0,
      });
      this.downloadRecipeVisible = false;
    },

    /**
     * 跳转到电子回单页面
     */
    jumpElectricRecipePage() {
      this.$router.push('/trade/digital-receipt-list-partners');
    },
    /**
     * 格式化数据
     */
    itemFormatter(row, column, item) {
      // item的formatter方法存在
      if (item.formatter) {
        return formatter[item.formatter](row, column, row[item.prop]);
      }
      return row[item.prop];
    },
    /**
     * 显示抽屉
     * @param {*} type
     * @return {*}
     */
    showDrawer() {
      this.drawerVisible = true;
    },
    isShowExtMerId() {
      if (
        this.queryForm.pay_type_list?.some((item) => item === 'A1') ||
        this.queryForm.pay_type_list?.some((item) => item === 'A2')
      ) {
        return false;
      } else {
        return true;
      }
    },
    isShowBankMode() {
      if (
        this.queryForm.pay_type_list.length === 0 ||
        this.queryForm.pay_type_list?.some((item) => item === '') ||
        this.queryForm.pay_type_list?.some((item) => item === '21') ||
        this.queryForm.pay_type_list?.some((item) => item === '22')
      ) {
        return true;
      } else {
        return false;
      }
    },
  },

  // eslint-disable-next-line vue/order-in-components
  computed: {
    // ...mapGetters(['products', 'channel_huifu_id']),
    products() {
      return this.$hfStore.getters.products;
    },
    channel_huifu_id() {
      return this.$hfStore.getters.channel_huifu_id;
    },
    //消费成功笔数
    cost_succ_count() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '1' && item.trans_stat === 'S' && item.pre_auth_flag !== '1') {
          num += Number(item.count_number);
        }
      });
      return num;
    },
    //消费成功金额(元)
    cost_succ_amt() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '1' && item.trans_stat === 'S' && item.pre_auth_flag !== '1') {
          num = accAdd(num, item.sum_ord_amt);
        }
      });
      return num;
      // return amtFormat(num, 2);
    },
    // 消费总手续费
    cost_charge_count() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        if (item.trans_major_category === '1' && item.trans_stat === 'S' && item.pre_auth_flag !== '1') {
          num = accAdd(num, item.sum_fee_amt);
        }
      });
      return num;
      // return num.toFixed(2);
    },
    //预授权成功笔数
    cost_pre_auth_succ_count() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '1' && item.pre_auth_flag === '1' && item.trans_stat === 'S') {
          num += Number(item.count_number);
        }
      });
      return num;
    },
    //预授权成功金额
    cost_pre_auth_succ_amt() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '1' && item.pre_auth_flag === '1' && item.trans_stat === 'S') {
          num = accAdd(num, item.sum_ord_amt);
        }
      });
      return num;
      // return amtFormat(num, 2);
    },
    //预授权完成成功笔数
    cost_pre_auth_complete_succ_count() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '1' && item.pre_auth_flag === '2' && item.trans_stat === 'S') {
          num += Number(item.count_number);
        }
      });
      return num;
    },
    //预授权完成成功金额
    cost_pre_auth_complete_succ_amt() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '1' && item.pre_auth_flag === '2' && item.trans_stat === 'S') {
          num = accAdd(num, item.sum_ord_amt);
        }
      });
      return num;
      // return amtFormat(num, 2);
    },

    //退款成功笔数
    refund_succ_count() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        // trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        // trans_stat 交易状态 P-处理中 S-成功 F-失败
        // pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        if (item.trans_major_category === '2' && item.trans_stat === 'S' && item.pre_auth_flag !== '1') {
          num += Number(item.count_number);
        }
      });
      return num;
    },
    //退款成功金额(元)
    refund_succ_amt() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        // trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        // trans_stat 交易状态 P-处理中 S-成功 F-失败
        // pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        if (item.trans_major_category === '2' && item.trans_stat === 'S' && item.pre_auth_flag !== '1') {
          // num += item.sum_ord_amt * 1;
          num = accAdd(num, item.sum_ord_amt);
        }
      });
      return num;
      // return amtFormat(num, 2);
    },
    // 退款总手续费
    refund_charge_count() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        if (item.trans_major_category === '2' && item.trans_stat === 'S' && item.pre_auth_flag !== '1') {
          // num += item.sum_fee_amt;
          num = accAdd(num, item.sum_fee_amt);
        }
      });
      return num;
      // return num.toFixed(2);
    },
    //预授权撤销成功笔数
    refund_pre_auth_succ_count() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '2' && item.pre_auth_flag === '1' && item.trans_stat === 'S') {
          num += Number(item.count_number);
        }
      });
      return num;
    },
    //预授权撤销成功金额
    refund_pre_auth_succ_amt() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '2' && item.pre_auth_flag === '1' && item.trans_stat === 'S') {
          num = accAdd(num, item.sum_ord_amt);
        }
      });
      return num;
      // return amtFormat(num, 2);
    },
    //预授权完成撤销成功笔数
    refund_pre_auth_complete_succ_count() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '2' && item.pre_auth_flag === '2' && item.trans_stat === 'S') {
          num += Number(item.count_number);
        }
      });
      return num;
    },
    //预授权完成撤销成功金额
    refund_pre_auth_complete_succ_amt() {
      let num = 0;
      this.sum_table_data.forEach((item) => {
        //trans_major_category 交易大类 1-正向交易流水 2-退款交易流水
        //pre_auth_flag 预授权标记 0-非预授权 1-预授权 2-预授权完成
        //trans_stat 交易状态 P-处理中 S-成功 F-失败
        if (item.trans_major_category === '2' && item.pre_auth_flag === '2' && item.trans_stat === 'S') {
          // num += item.sum_ord_amt * 1;
          num = accAdd(num, item.sum_ord_amt);
        }
      });
      return num;
      // return amtFormat(num, 2);
    },

    //总笔数
    total_succ_count() {
      return this.cost_succ_count + this.refund_succ_count;
    },
  },
};
</script>

<style lang="scss" scoped>
.card-form {
  .box-card {
    margin: 20px;

    ::v-deep .el-card__header {
      padding: 28px 24px 4px;
      border-bottom: none;

      .card-title {
        color: rgba(29, 33, 41, 1);
        font-size: 16px;
        font-weight: bold;
      }
    }

    .classify {
      display: flex;
      justify-content: space-between;
      padding-right: 72px;
      color: rgba(29, 33, 41, 1);
      font-size: 14px;
      font-weight: 400;
      line-height: 30px;
    }

    .class-tip {
      color: rgba(0, 0, 0, 0.45);
      font-size: 12px;
    }

    ::v-deep .el-form-item__label {
      display: inline-block;
      height: 30px;
      padding: 0;
      color: rgba(29, 33, 41, 1);
      font-weight: normal;
      line-height: 30px;
    }

    ::v-deep .el-form-item__content {
      display: flex;
    }
  }

  .el-flex-row {
    flex-wrap: nowrap;
  }

  ::v-deep .imgActive {
    .el-form-item__label {
      display: inline-block;
      padding: 0 0 10px;
      float: none;
      text-align: left;
    }

    .el-form-item__content {
      margin-left: 0 !important;
    }
  }

  ::v-deep .errorActive {
    label::before,
    .el-form-item__error {
      display: none;
    }
  }

  .btn-card {
    display: flex;
    justify-content: center;

    .el-button {
      padding: 9px 50px;
    }
  }
}

.select-input {
  ::v-deep .el-select .el-input__inner {
    border-right: none;
    border-bottom-right-radius: 0;
    border-top-right-radius: 0;
  }

  ::v-deep .el-input .el-input__inner {
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
  }

  .el-autocomplete {
    top: -2px;
  }
}

.input-input {
  ::v-deep .el-input:first-child .el-input__inner {
    border-right: none;
    border-bottom-right-radius: 0;
    border-top-right-radius: 0;
  }

  ::v-deep .el-input:nth-child(2) .el-input__inner {
    border-bottom-left-radius: 0;
    border-top-left-radius: 0;
  }
}

.order {
  position: relative;

  .question {
    position: absolute;
    top: -25px;
    left: 45px;
    width: 16px;
    height: 16px;
  }
}

.box-card {
  .el-form-item {
    margin-bottom: 10px;
  }

  .sum-wrap {
    display: flex;
    flex-wrap: wrap;
    text-align: center;

    .sum-block {
      display: flex;
      width: 33.3%;
      flex-direction: column;
      align-items: flex-start;
      margin-bottom: 16px;
      color: rgba(29, 33, 41, 1);
      font-size: 14px;

      .sum-block-title {
        font-weight: bold;
      }

      .sum-block-info {
        display: flex;
        flex-wrap: wrap;

        div {
          margin-right: 20px;
          line-height: 30px;
          text-align: left;

          .tit {
            color: rgba(78, 89, 105, 1);
          }
        }
      }
    }
  }

  .arrow-wrap {
    padding-top: 5px;
    color: rgba(11, 90, 254, 1);
    cursor: pointer;
    font-size: 14px;
    line-height: 30px;
    text-align: center;

    span {
      margin-right: 2px;
    }
  }
}

.bottom-search-wrap {
  width: 100%;
  padding-top: 18px;
  border-top: 1px dashed #e5e6eb;
  margin-top: 14px;
}

.custom.el-button {
  height: 36px;
  padding: 7px 20px;
  border: 1px solid #0d6eff;
  background: rgba(255, 255, 255, 1);
  border-radius: 2px;
  color: #0d6eff;
  opacity: 1;

  &.el-button--primary {
    background: rgba(13, 110, 255, 1);
    color: #fff;
  }
}

.merchant-search {
  width: 100%;

  ::v-deep .el-input {
    .el-input__inner {
      border-right: 1px solid #e5e6eb;
      border-top-right-radius: 2px;

      &:focus {
        border-right-color: #0d6eff;
      }

      &:hover {
        border-right-color: #e5e6eb;
      }
    }

    &.is-focus {
      .el-input__inner {
        border-right-color: #0d6eff;
      }
    }
  }
}

.title-btn {
  padding: 0;
  float: left;
}

.recipe-dialog-content {
  font-weight: bold;
  line-height: 30px;
  text-align: center;

  span {
    font-size: 12px;
    font-weight: 400;
  }
}

.el-col {
  min-height: 80px;
  height: 55px;
}

/* 自定义 placeholder 样式 */
.custom-select ::placeholder {
  color: #4e5969; /* 将 placeholder 颜色设为黑色 */
  opacity: 1; /* 确保颜色不透明 */
}
::v-deep .parent-div {
  width: 100%;
}

::v-deep .title-height {
  line-height: 22px;
  padding-bottom: 4px;
}
</style>
