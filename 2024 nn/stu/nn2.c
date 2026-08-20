#include <stdio.h>
#include <stdlib.h>
#include <math.h>
#include "nn.h"

// 激活函数（Sigmoid）
double sigmoid(double x) {
    return 1.0 / (1.0 + exp(-x));
}

// 激活函数的导数
double sigmoid_derivative(double x) {
    return x * (1.0 - x);
}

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

void forward_propagate(Network *network, double *input) {
    Layer *current_layer;
    double *current_input = input;
    
    for (int l = 0; l < network->num_layers; l++) {
        current_layer = &network->layers[l];
        
        for (int i = 0; i < current_layer->output_size; i++) {
            current_layer->output[i] = 0;
            for (int j = 0; j < current_layer->input_size; j++) {
                current_layer->output[i] += current_input[j] * current_layer->weights[j][i];
            }
            current_layer->output[i] += current_layer->biases[i];
            current_layer->output[i] = sigmoid(current_layer->output[i]);
        }
        current_input = current_layer->output;
    }
}

void backward_propagate(Network *network, double *input, double *target, double learning_rate) {
    Layer *current_layer;
    Layer *next_layer;
    
    current_layer = &network->layers[network->num_layers - 1];
    for (int i = 0; i < current_layer->output_size; i++) {
        double output = current_layer->output[i];
        current_layer->delta[i] = (target[i] - output) * sigmoid_derivative(output);
    }
    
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

void train(Network *network, double **inputs, double **targets, int num_samples, int epochs, double learning_rate) {
    for (int epoch = 0; epoch < epochs; epoch++) {
        printf("--Epoch-- %d\n", epoch);
        for (int sample = 0; sample < num_samples; sample++) {
            forward_propagate(network, inputs[sample]);
            backward_propagate(network, inputs[sample], targets[sample], learning_rate);
        }
    }
}

void predict(Network *network, double *input, double *output) {
    forward_propagate(network, input);
    Layer *output_layer = &network->layers[network->num_layers - 1];
    for (int i = 0; i < output_layer->output_size; i++) {
        output[i] = output_layer->output[i];
    }
}

int main() {
    int layer_sizes[] = {4, 3, 2}; 
    int num_layers = 3;
    
    Network network = create_network(layer_sizes, num_layers);
    
    int num_samples = 4;
    double **inputs = (double **)malloc(num_samples * sizeof(double *));
    double **targets = (double **)malloc(num_samples * sizeof(double *));
    for (int i = 0; i < num_samples; i++) {
        inputs[i] = (double *)malloc(layer_sizes[0] * sizeof(double));
        targets[i] = (double *)malloc(layer_sizes[num_layers - 1] * sizeof(double));
    }
    
    // Example data
    inputs[0][0] = 0.1; inputs[0][1] = 0.2; inputs[0][2] = 0.3; inputs[0][3] = 0.4; targets[0][0] = 1.0; targets[0][1] = 0.0;
    inputs[1][0] = 0.5; inputs[1][1] = 0.6; inputs[1][2] = 0.7; inputs[1][3] = 0.8; targets[1][0] = 0.0; targets[1][1] = 1.0;
    inputs[2][0] = 0.9; inputs[2][1] = 1.0; inputs[2][2] = 1.1; inputs[2][3] = 1.2; targets[2][0] = 1.0; targets[2][1] = 0.0;
    inputs[3][0] = 1.3; inputs[3][1] = 1.4; inputs[3][2] = 1.5; inputs[3][3] = 1.6; targets[3][0] = 0.0; targets[3][1] = 1.0;
    
    train(&network, inputs, targets, num_samples, 3000, 0.1);
    
    double input[4] = {0.1, 0.2, 0.3, 0.4};
    double output[2];
    predict(&network, input, output);
    
    printf("Predicted output: %f, %f\n", output[0], output[1]);
    
    for (int i = 0; i < num_samples; i++) {
        free(inputs[i]);
        free(targets[i]);
    }
    free(inputs);
    free(targets);
    free_network(&network);
    
    return 0;
}