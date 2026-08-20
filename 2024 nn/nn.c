/*
 * File:    nn.c
 * Author:  Yubo Yuan
 * Date:    2025-01-11
 * Version: 1.0
 *
 * Modification History:
 * Date        Author      Version     Description
 * ----------  ----------  ---------   ----------------------------------------
 * 2025-01-11  Yubo Yuan   1.0         Initial creation.
 */

#include <stdio.h>
#include <stdlib.h>
#include <math.h>

// ***
typedef struct 
{
    int input_size;
    int output_size;
    double **weights;
    double *biases;
    double *output;
    double *delta;
} Layer;

typedef struct 
{
    int num_layers;
    Layer *layers;
} Network;

// ***

// 激活函数
double sigmoid(double x) {
    return 1.0 / (1.0 + exp(-x));
}

// 激活函数的导数
double sigmoid_derivative(double x) {
    return x * (1.0 - x);
}

// 创建一个神经网络层
Layer create_layer(int input_size, int output_size) {
    Layer layer;
    layer.input_size = input_size;
    layer.output_size = output_size;
    
    layer.weights = (double **)malloc(input_size * sizeof(double *));
    for (int i = 0; i < input_size; i++) {
        layer.weights[i] = (double *)malloc(output_size * sizeof(double));
        for (int j = 0; j < output_size; j++) {
            layer.weights[i][j] = ((double)rand() / RAND_MAX) * 2 - 1;
        }
    }
    
    layer.biases = (double *)malloc(output_size * sizeof(double));
    layer.output = (double *)malloc(output_size * sizeof(double));
    layer.delta = (double *)malloc(output_size * sizeof(double));
    
    return layer;
}

// 创建一个神经网络
Network create_network(int *layer_sizes, int num_layers) {
    Network network;
    network.num_layers = num_layers;
    network.layers = (Layer *)malloc(num_layers * sizeof(Layer));
    
    for (int i = 0; i < num_layers; i++) {
        int input_size = (i == 0) ? layer_sizes[0] : layer_sizes[i-1];
        network.layers[i] = create_layer(input_size, layer_sizes[i]);
    }
    
    return network;
}

// 释放神经网络节约内存
void free_network(Network *network) {
    for (int i = 0; i < network->num_layers; i++) {
        for (int j = 0; j < network->layers[i].input_size; j++) {
            free(network->layers[i].weights[j]);
        }
        free(network->layers[i].weights);
        free(network->layers[i].biases);
        free(network->layers[i].output);
        free(network->layers[i].delta);
    }
    free(network->layers);
}

// 正向传播
void forward_propagate(Network *network, double *input) {
    Layer *current_layer;
    double *current_input = input;
    
    // 计算每一层的输出
    for (int l = 0; l < network->num_layers; l++) {
        current_layer = &network->layers[l];

        // 计算当前层的输出
        for (int i = 0; i < current_layer->output_size; i++) {
            current_layer->output[i] = 0;

            // 计算当前神经元的输出
            for (int j = 0; j < current_layer->input_size; j++) {
                current_layer->output[i] += current_input[j] * current_layer->weights[j][i];
            }
            current_layer->output[i] += current_layer->biases[i];
            current_layer->output[i] = sigmoid(current_layer->output[i]);
        }
        current_input = current_layer->output;
    }
}

// 反向传播
void backward_propagate(Network *network, double *input, double *target, double learning_rate) {
    Layer *current_layer;
    Layer *next_layer;
    
    // 计算输出层的误差
    current_layer = &network->layers[network->num_layers - 1];
    for (int i = 0; i < current_layer->output_size; i++) {
        double output = current_layer->output[i];
        current_layer->delta[i] = (target[i] - output) * sigmoid_derivative(output);
    }
    
    // 计算隐藏层的误差
    for (int l = network->num_layers - 2; l >= 0; l--) {
        current_layer = &network->layers[l];
        next_layer = &network->layers[l + 1];
        
        for (int i = 0; i < current_layer->output_size; i++) {
            double error = 0.0;
            for (int j = 0; j < next_layer->output_size; j++) {
                error += next_layer->delta[j] * next_layer->weights[i][j];
            }
            current_layer->delta[i] = error * sigmoid_derivative(current_layer->output[i]);
        }
    }
    
    // 更新权重和偏置
    double *current_input = input;
    for (int l = 0; l < network->num_layers; l++) {
        current_layer = &network->layers[l];
        
        for (int i = 0; i < current_layer->input_size; i++) {
            for (int j = 0; j < current_layer->output_size; j++) {
                current_layer->weights[i][j] += learning_rate * current_layer->delta[j] * current_input[i];
            }
        }
        
        for (int i = 0; i < current_layer->output_size; i++) {
            current_layer->biases[i] += learning_rate * current_layer->delta[i];
        }
        
        current_input = current_layer->output;
    }
}

// 训练神经网络
void train(Network *network, double **inputs, double **targets, int num_samples, int epochs, double learning_rate) {
    for (int epoch = 0; epoch < epochs; epoch++) {
        printf("[Epoch]: %d\n", epoch);
        for (int sample = 0; sample < num_samples; sample++) {
            forward_propagate(network, inputs[sample]);
            backward_propagate(network, inputs[sample], targets[sample], learning_rate);
        }
    }
}

// 预测结果
void predict(Network *network, double *input, double *output) {
    forward_propagate(network, input);
    Layer *output_layer = &network->layers[network->num_layers - 1];
    for (int i = 0; i < output_layer->output_size; i++) {
        output[i] = output_layer->output[i];
    }
}

// *** 保存和加载神经网络 ***
void save_network(Network *network, const char *filename) {
    FILE *file = fopen(filename, "wb");
    if (file == NULL) {
        perror("Failed to open file for saving network");
        return;
    }

    fwrite(&network->num_layers, sizeof(int), 1, file);
    for (int l = 0; l < network->num_layers; l++) {
        Layer *layer = &network->layers[l];
        fwrite(&layer->input_size, sizeof(int), 1, file);
        fwrite(&layer->output_size, sizeof(int), 1, file);
        for (int i = 0; i < layer->input_size; i++) {
            fwrite(layer->weights[i], sizeof(double), layer->output_size, file);
        }
        fwrite(layer->biases, sizeof(double), layer->output_size, file);
    }

    fclose(file);
}

void load_network(Network *network, const char *filename) {
    FILE *file = fopen(filename, "rb");
    if (file == NULL) {
        perror("Failed to open file for loading network");
        return;
    }

    fread(&network->num_layers, sizeof(int), 1, file);
    network->layers = (Layer *)malloc(network->num_layers * sizeof(Layer));
    for (int l = 0; l < network->num_layers; l++) {
        Layer *layer = &network->layers[l];
        fread(&layer->input_size, sizeof(int), 1, file);
        fread(&layer->output_size, sizeof(int), 1, file);
        layer->weights = (double **)malloc(layer->input_size * sizeof(double *));
        for (int i = 0; i < layer->input_size; i++) {
            layer->weights[i] = (double *)malloc(layer->output_size * sizeof(double));
            fread(layer->weights[i], sizeof(double), layer->output_size, file);
        }
        layer->biases = (double *)malloc(layer->output_size * sizeof(double));
        fread(layer->biases, sizeof(double), layer->output_size, file);
        layer->output = (double *)malloc(layer->output_size * sizeof(double));
        layer->delta = (double *)malloc(layer->output_size * sizeof(double));
    }

    fclose(file);
}

void read_training_data(const char *filename, double ***inputs, double ***targets, int *num_samples, int input_size, int output_size) {
    FILE *file = fopen(filename, "r");
    if (file == NULL) {
        perror("Failed to open training data file");
        return;
    }

    fscanf(file, "%d", num_samples);
    *inputs = (double **)malloc(*num_samples * sizeof(double *));
    *targets = (double **)malloc(*num_samples * sizeof(double *));
    for (int i = 0; i < *num_samples; i++) {
        (*inputs)[i] = (double *)malloc(input_size * sizeof(double));
        (*targets)[i] = (double *)malloc(output_size * sizeof(double));
        for (int j = 0; j < input_size; j++) {
            fscanf(file, "%lf", &(*inputs)[i][j]);
        }
        for (int j = 0; j < output_size; j++) {
            fscanf(file, "%lf", &(*targets)[i][j]);
        }
    }

    fclose(file);
}
// *** *** 


int main() {
    int layer_sizes[] = {4, 3, 2}; // 输入层4个神经元，隐藏层3个神经元，输出层2个神经元
    int num_layers = 3;
    Network network;
    
    if (fopen("dataset", "r")) {
        load_network(&network, "dataset");
    } else {
        network = create_network(layer_sizes, num_layers);
        
        int num_samples;
        double **inputs, **targets;
        read_training_data("train.txt", &inputs, &targets, &num_samples, layer_sizes[0], layer_sizes[num_layers - 1]);
        
        train(&network, inputs, targets, num_samples, 1000, 0.1);
        
        save_network(&network, "dataset");
        
        for (int i = 0; i < num_samples; i++) {
            free(inputs[i]);
            free(targets[i]);
        }
        free(inputs);
        free(targets);
    }
    
    double input[4] = {0.1, 0.2, 0.3, 0.4};
    double output[2];
    predict(&network, input, output);
    
    printf("Predicted output: %f, %f\n", output[0], output[1]);
    
    free_network(&network);
    
    return 0;
}